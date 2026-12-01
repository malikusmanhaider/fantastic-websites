@echo off
title Liberty Walk F40 - Local Server
cd /d "%~dp0"
echo Starting Liberty Walk F40 ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
npm run dev -- --open
pause

