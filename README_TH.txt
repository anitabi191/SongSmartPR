SongSmartPR สำหรับ Windows 10/11
=================================

สิ่งที่เตรียมไว้
- ปรับระบบเล่นเสียงให้รองรับ Windows ผ่าน pygame
- ปรับการเปิดกล้องให้รองรับ Windows DirectShow / Media Foundation
- เตรียมสคริปต์สร้าง SongSmartPR.exe แบบไฟล์เดียว

วิธีสร้างไฟล์ EXE (ไม่ต้องใช้ Visual Studio Code)
1. ติดตั้ง Python 3.11 แบบ 64-bit จาก https://www.python.org/downloads/
   ระหว่างติดตั้งให้เลือก "Add Python to PATH"
2. แตกไฟล์ ZIP นี้ไว้ในโฟลเดอร์บนเครื่อง Windows
3. ดับเบิลคลิก build_windows.bat และรอให้ติดตั้งแพ็กเกจจนเสร็จ
4. ไฟล์โปรแกรมจะอยู่ที่ dist\SongSmartPR.exe

การตั้งค่า API Key
1. คัดลอก .env.example แล้วเปลี่ยนชื่อสำเนาเป็น .env
2. เปิด .env ด้วย Notepad
3. ใส่ Groq API Key หลัง GROQ_API_KEY=
4. บันทึกไฟล์ .env ไว้ในโฟลเดอร์เดียวกับ SongSmartPR.exe

ข้อกำหนดการใช้งาน
- ต้องเชื่อมต่ออินเทอร์เน็ตเพื่อใช้ Groq, Google Speech Recognition และ gTTS
- ต้องมีไมโครโฟนและกล้อง หากไม่มี กล้องจะไม่แสดงภาพ แต่ส่วนอื่นอาจยังทำงานได้
- Windows อาจถามอนุญาตการเข้าถึงไมโครโฟน/กล้อง ให้กดอนุญาต
- ต้องเก็บไฟล์ .env เป็นความลับ ห้ามส่งต่อเพราะมี API Key
- ไฟล์ EXE จะถูกสร้างบน Windows ด้วย build_windows.bat; สภาพแวดล้อมนี้ไม่สามารถคอมไพล์ Windows EXE โดยตรงได้

หมายเหตุ
ไฟล์ต้นทางที่ได้รับเป็น Docker Image สำหรับ Linux ARM64 จึงได้ดึงซอร์สโค้ด
และทรัพยากรจาก Image แล้วปรับส่วนที่จำเป็นสำหรับ Windows ก่อนเตรียมชุดสร้าง EXE
