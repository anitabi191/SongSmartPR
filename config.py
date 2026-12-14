# Configuration for AI Emotional PR Assistant
import os

# Hardware Settings
CAMERA_INDEX = 0
ULTRASONIC_TRIG = 23
ULTRASONIC_ECHO = 24

# AI Settings - Detailed Emotional Mapping
# เราเพิ่ม prefix, suffix และคำแนะนำสำหรับ AI เพื่อให้โทนการพูดชัดเจนขึ้น
EMOTION_THEMES = {
    'happy': {
        'color': '#FFB6C1', 
        'tone': 'enthusiastic', 
        'image': 'happy.jpg',
        'prefix': "ว้าว! ดีใจด้วยนะคะ ",
        'suffix': " หวังว่าวันนี้จะเป็นวันที่ดีของคุณนะคะ",
        'bg_sound': 'happy_chime.mp3'
    },
    'sad': {
        'color': '#ADD8E6', 
        'tone': 'gentle', 
        'image': 'sad.jpg',
        'prefix': "พี่สองเข้าใจความรู้สึกนะคะ ",
        'suffix': " พี่สองเป็นกำลังใจให้นะคะ",
        'bg_sound': 'sad_soft.mp3'
    },
    'angry': {
        'color': '#FFFFE0', 
        'tone': 'polite_and_fast', 
        'image': 'angry.jpg',
        'prefix': "พี่สองขออภัยด้วยนะคะ ",
        'suffix': " พี่สองจะช่วยตรวจสอบให้ค่ะ",
        'bg_sound': 'alert_soft.mp3'
    },
    'neutral': {
        'color': '#FFFFFF', 
        'tone': 'professional', 
        'image': 'neutral.jpg',
        'prefix': "",
        'suffix': "",
        'bg_sound': 'neutral_ping.mp3'
    }
}

# Path settings
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
ASSETS_PATH = os.path.join(PROJECT_ROOT, 'assets')
SOUNDS_PATH = os.path.join(ASSETS_PATH, 'sounds')
THEMES_PATH = os.path.join(ASSETS_PATH, 'themes')
