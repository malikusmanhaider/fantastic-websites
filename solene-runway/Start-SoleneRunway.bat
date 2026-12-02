@echo off
title SOLENE Runway - Local Server
cd /d "%~dp0"
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":4190 " ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
echo Starting SOLENE Runway ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 2 /nobreak >nul & start "" http://localhost:4190"
npm run start -- --port 4190
pause
