@echo off
echo ============================================
echo   Webcake Travel - Dang khoi dong...
echo ============================================

echo.
echo Backend: http://localhost:5011
echo Frontend: http://localhost:5173
echo.
echo Nhan Ctrl+C de dung server.
echo ============================================

start "Webcake Backend" cmd /k "cd /d "%~dp0backend" && npm start"
timeout /t 2 /nobreak > nul
start "Webcake Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"
timeout /t 3 /nobreak > nul
start "" "http://localhost:5173"
