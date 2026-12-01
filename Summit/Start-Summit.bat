@echo off
title Summit - Local Server
cd /d "%~dp0"
echo Starting Summit website at http://localhost:5173 ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 1 /nobreak >nul & start "" http://localhost:5173"
node -e "import('node:http').then(async({createServer})=>{const fs=await import('node:fs'),p=await import('node:path'),m={'.html':'text/html; charset=utf-8','.webp':'image/webp','.json':'application/json','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png'};createServer((q,s)=>{let u=(q.url||'/').split('?')[0];if(u==='/')u='/index.html';const f=p.resolve('.'+u);if(!f.startsWith(p.resolve('.'))||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end('Not found');}s.writeHead(200,{'Content-Type':m[p.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(s);}).listen(5173,()=>console.log('Summit running at http://localhost:5173'));})"
pause

