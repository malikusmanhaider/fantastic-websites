@echo off
title CREW COLOUR - Local Server
cd /d "%~dp0"
echo Starting CREW COLOUR ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 2 /nobreak >nul & start "" http://localhost:4189"
npm run start -- --port 4189
pause

