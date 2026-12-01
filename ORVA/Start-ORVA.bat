@echo off
title ORVA - Local Server
cd /d "%~dp0"
echo Starting ORVA — Six worlds ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
npm run dev -- --open
pause

