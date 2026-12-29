@echo off
echo =======================================
echo     BUILD SITUS STATIS UNTUK VERCEL
echo =======================================

echo 1. Mengumpulkan file statis (CSS/JS/IMG) terbaru...
venv\Scripts\python.exe manage.py collectstatic --noinput

echo.
echo 2. Menyatukan proyek menjadi web statis murni...
venv\Scripts\python.exe manage.py distill-local docs --force

echo.
echo 3. Membersihkan dan memperbarui folder docs\static...
if exist docs\static rmdir /s /q docs\static
mkdir docs\static
xcopy staticfiles\* docs\static\ /s /e /y /q >nul

echo.
echo =======================================
echo PROSES BUILD SELESAI!
echo =======================================
echo Untuk deploy ke Vercel, jalankan perintah ini di Terminal:
echo git add .
echo git commit -m "Update website terbaru"
echo git push origin main
echo.
pause
