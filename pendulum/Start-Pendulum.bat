@echo off
title PENDULUM - Local Server
cd /d "%~dp0"
echo Starting PENDULUM ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 2 /nobreak >nul & start "" http://localhost:4188/?demo=agency"
npm run start -- --port 4188
pause
