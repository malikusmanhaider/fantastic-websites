@echo off
title Snow Bandits - Local Server
cd /d "%~dp0"
echo Starting Snow Bandits at http://127.0.0.1:4175 ...
echo Keep this window open while using the website. Close it to stop the server.
echo.
start "" cmd /c "timeout /t 1 /nobreak >nul & start "" http://127.0.0.1:4175"
node -e "import('node:http').then(async({createServer})=>{const fs=await import('node:fs'),p=await import('node:path'),r=p.resolve('dist'),m={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};createServer((q,s)=>{let u=decodeURIComponent((q.url||'/').split('?')[0]);if(u==='/')u='/index.html';const f=p.resolve(r,'.'+u);if(!f.startsWith(r)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end('Not found');}s.writeHead(200,{'Content-Type':m[p.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(s);}).listen(4175,'127.0.0.1',()=>console.log('Snow Bandits listening on http://127.0.0.1:4175'));})"
pause

