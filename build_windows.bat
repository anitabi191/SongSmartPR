@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
echo ==========================================
echo       SongSmartPR - Windows EXE Builder
echo ==========================================
where py >nul 2>nul
if errorlevel 1 (
  echo ไม่พบ Python กรุณาติดตั้ง Python 3.11 64-bit จาก python.org
  echo ระหว่างติดตั้งให้เลือก Add Python to PATH
  pause
  exit /b 1
)
if not exist ".venv" (
  py -3.11 -m venv .venv
  if errorlevel 1 (
    echo สร้าง Python environment ไม่สำเร็จ
    pause
    exit /b 1
  )
)
call ".venv\Scripts\activate.bat"
python -m pip install --upgrade pip
if errorlevel 1 goto :failed
python -m pip install -r requirements.txt
if errorlevel 1 goto :failed
python -m PyInstaller --noconfirm --clean --onefile --windowed --name SongSmartPR --collect-all cv2 --collect-all pygame --hidden-import speech_recognition --add-data "assets;assets" main.py
if errorlevel 1 goto :failed
echo.
echo สำเร็จ! ไฟล์อยู่ที่ dist\SongSmartPR.exe
echo คัดลอกไฟล์ .env ไปไว้ในโฟลเดอร์เดียวกับ EXE และใส่ GROQ_API_KEY
pause
exit /b 0
:failed
echo.
echo เกิดข้อผิดพลาดระหว่างติดตั้งหรือสร้าง EXE
pause
exit /b 1
