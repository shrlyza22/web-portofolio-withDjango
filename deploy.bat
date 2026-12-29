@echo off
echo =======================================
echo     BUILD SITUS STATIS (VERCEL DAN GITHUB PAGES)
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
echo 4. Membuat path statis relatif agar jalan di Vercel dan GitHub Pages...
powershell -Command "(Get-Content docs\index.html) -replace '\"/static/', '\"static/' | Set-Content docs\index.html"

echo.
echo =======================================
echo PROSES BUILD SELESAI!
echo =======================================
echo Untuk deploy, jalankan perintah ini di Terminal:
echo git add .
echo git commit -m "Update website terbaru"
echo git push origin main
echo.
pause
