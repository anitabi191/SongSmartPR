import logging
import os
import queue
import threading
import time
import sys
import tkinter as tk
from pathlib import Path

from config import EMOTION_THEMES
from modules.brain import BrainSystem
from modules.interface import PRInterface
from modules.vision import VisionSystem
from modules.voice import VoiceSystem

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger("SongSmartPrForPi4")


def load_local_env():
    app_dir = Path(sys.executable).resolve().parent if getattr(sys, "frozen", False) else Path(__file__).resolve().parent
    env_file = app_dir / ".env"
    if not env_file.is_file():
        return
    for line in env_file.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip("\"'"))


def emotion_from_text(text):
    """Low-cost Thai keyword signal for response tone on Raspberry Pi."""
    text = text.lower()
    words = {
        "angry": ("โกรธ", "โมโห", "ไม่พอใจ", "หงุดหงิด", "ร้องเรียน", "แย่มาก"),
        "sad": ("เสียใจ", "เศร้า", "ท้อ", "กังวล", "กลัว", "ไม่ไหว"),
        "happy": ("ดีใจ", "มีความสุข", "ชอบมาก", "เยี่ยม", "ขอบคุณ", "สนุก"),
    }
    for emotion, terms in words.items():
        if any(term in text for term in terms):
            return emotion
    return "neutral"


def main():
    load_local_env()
    api_key = os.environ.get("GROQ_API_KEY", "").strip()
    if not api_key:
        import tkinter.messagebox as messagebox
        temp_root = tk.Tk()
        temp_root.withdraw()
        messagebox.showerror(
            "ยังไม่ได้ตั้งค่า API Key",
            "กรุณาสร้างไฟล์ .env ไว้ในโฟลเดอร์เดียวกับ SongSmartPR.exe\\n"
            "แล้วใส่บรรทัดนี้:\\nGROQ_API_KEY=ใส่คีย์ของคุณ"
        )
        temp_root.destroy()
        return

    brain = BrainSystem(api_key)
    vision = VisionSystem()
    voice = VoiceSystem()
    root = tk.Tk()
    ui = PRInterface(root, {"EMOTION_THEMES": EMOTION_THEMES})

    events = queue.Queue()
    camera_events = queue.Queue()
    frame_queue = queue.Queue(maxsize=1)
    state = {"value": "INTRO", "emotion": "neutral"}
    stop_event = threading.Event()

    def speak(text, emotion, completion=None):
        def run():
            ok = voice.speak(text, emotion)
            events.put(("speech_done", (ok, completion)))
        threading.Thread(target=run, daemon=True).start()

    def start_listening():
        if state["value"] != "STANDBY":
            return
        state["value"] = "WAITING"
        ui.set_question_button(False, "กำลังฟัง...")
        ui.update_status("กำลังฟังเสียง...", "#27845B")
        ui.update_message("พี่สองกำลังฟังอยู่ค่ะ เชิญพูดได้เลยค่ะ")

        def listen_and_answer():
            text = voice.listen()
            if not text:
                events.put(("listen_error", ()))
                return
            emotion = emotion_from_text(text)
            events.put(("user_text", (text,)))
            camera_events.put(("emotion", (emotion,)))
            events.put(("status", ("กำลังคิดคำตอบ...", "#B07814")))
            answer = brain.get_response(text, emotion)
            events.put(("answer", (answer, emotion)))

        threading.Thread(target=listen_and_answer, daemon=True).start()

    ui.on_start_callback = start_listening

    def poll_events():
        try:
            while True:
                kind, payload = events.get_nowait()
                if kind == "user_text":
                    ui.append_message("คุณ", payload[0])
                elif kind == "answer":
                    answer, emotion = payload
                    ui.append_message("พี่สอง", answer)
                    state["value"] = "SPEAKING"
                    ui.update_status("กำลังพูด...", "#7554A6")
                    speak(answer, emotion, "STANDBY")
                elif kind == "status":
                    ui.update_status(*payload)
                elif kind == "listen_error":
                    ui.update_message("ไม่ได้ยินเสียง ลองกดถามอีกครั้งนะคะ")
                    state["value"] = "STANDBY"
                    ui.set_question_button(True, "🎙️  กดเพื่อถาม")
                    ui.update_status("พร้อมทำงาน")
                elif kind == "speech_done":
                    ok, completion = payload
                    if completion == "STANDBY":
                        state["value"] = "STANDBY"
                        ui.set_question_button(True, "🎙️  กดเพื่อถาม")
                        ui.update_status("พร้อมทำงาน" if ok else "เสียงเล่นไม่สำเร็จ ตรวจสอบ ALSA", "#27845B" if ok else "#B54747")
                elif kind == "camera_error":
                    ui.update_status("เปิดกล้องไม่ได้ ตรวจสอบ /dev/video0", "#B54747")
        except queue.Empty:
            pass
        if not stop_event.is_set():
            root.after(50, poll_events)

    def camera_loop():
        if not vision.cap.isOpened():
            events.put(("camera_error", ()))
            return
        while not stop_event.is_set():
            ok, frame = vision.cap.read()
            if not ok:
                events.put(("camera_error", ()))
                time.sleep(1)
                continue
            if frame_queue.full():
                try:
                    frame_queue.get_nowait()
                except queue.Empty:
                    pass
            try:
                frame_queue.put_nowait(frame)
            except queue.Full:
                pass
            time.sleep(0.04)

    def poll_camera():
        try:
            frame = frame_queue.get_nowait()
            ui.update_camera(frame)
        except queue.Empty:
            pass
        try:
            while True:
                kind, payload = camera_events.get_nowait()
                if kind == "emotion":
                    state["emotion"] = payload[0]
                    ui.update_emotion(payload[0])
        except queue.Empty:
            pass
        if not stop_event.is_set():
            root.after(60, poll_camera)

    def close_app():
        stop_event.set()
        vision.release()
        root.destroy()

    root.protocol("WM_DELETE_WINDOW", close_app)
    ui.update_status("กำลังทักทาย...")
    ui.append_message("พี่สอง", "สวัสดีค่ะ ยินดีต้อนรับสู่วิทยาลัยการอาชีพสองนะคะ")
    speak("สวัสดีค่ะ ยินดีต้อนรับสู่วิทยาลัยการอาชีพสองนะคะ", "neutral", "STANDBY")
    threading.Thread(target=camera_loop, daemon=True).start()
    root.after(50, poll_events)
    root.after(60, poll_camera)
    root.mainloop()


if __name__ == "__main__":
    main()
