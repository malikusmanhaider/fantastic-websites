@echo off
title AUREN - Local Server
cd /d "%~dp0"
echo Starting AUREN ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
npm run dev -- --host 127.0.0.1 --port 4185 --open
pause

