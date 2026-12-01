import {createServer} from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=import.meta.dirname;
const allowed=new Set(["index.html","styles.css","app.mjs","model.mjs","view.mjs","third.css","third.mjs","third-view.mjs","light.html","glass.html","public/light-background.jpg","public/light-background.mp4","public/glass-background.webp","public/glass-fallback.mp4"]);
const mime={'.html':'text/html','.css':'text/css','.mjs':'text/javascript','.jpg':'image/jpeg','.webp':'image/webp','.mp4':'video/mp4'};
createServer(async(req,res)=>{try{const file=decodeURIComponent(new URL(req.url,'http://habitflow.local').pathname).slice(1)||'index.html';if(!allowed.has(file)){res.writeHead(404);res.end();return;}const b=await fs.readFile(path.join(root,file));res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:b);}catch{res.writeHead(404);res.end();}}).listen(5173,'127.0.0.1',()=>console.log('HabitFlow listening on port 5173 — /light.html and /glass.html'));

