@echo off
echo ============================================
echo   Webcake - Cai dat dependencies
echo ============================================

echo.
echo [1/2] Cai dat Backend...
cd /d "%~dp0backend"
call npm install
if %errorlevel% neq 0 (
    echo LỖI: Cai dat backend that bai!
    pause
    exit /b 1
)

echo.
echo [2/2] Cai dat Frontend...
cd /d "%~dp0frontend"
call npm install
if %errorlevel% neq 0 (
    echo LỖI: Cai dat frontend that bai!
    pause
    exit /b 1
)

echo.
echo ============================================
echo   Cai dat hoan tat!
echo   Chay "start.bat" de khoi dong server.
echo ============================================
pause
