@echo off
title FIELD DAY - Local Server
cd /d "%~dp0"
echo Starting FIELD DAY ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 2 /nobreak >nul & start "" http://localhost:4187"
npm run start -- --port 4187
pause
