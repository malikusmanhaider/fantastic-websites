@echo off
title Fastshot - Local Server
cd /d "%~dp0"
echo Starting Fastshot ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
node serve.mjs
pause

