@echo off
title Loop Dept - Local Server
cd /d "%~dp0"
echo Starting Loop Dept at http://127.0.0.1:5296/ ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 1 /nobreak >nul & start "" http://127.0.0.1:5296/"
node server.mjs
pause

