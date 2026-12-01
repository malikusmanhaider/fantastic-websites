import http from 'node:http';import {readFile} from 'node:fs/promises';
const port=Number(process.env.PORT||5173);
http.createServer(async(req,res)=>{
if(!['/','/index.html'].includes(req.url.split('?')[0])){res.writeHead(404);res.end('Not found');return;}
try{const html=await readFile(new URL('./dist/index.html',import.meta.url));res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html);}catch{res.writeHead(503);res.end('Run npm run assets and npm run build first');}
}).listen(port,'0.0.0.0',()=>console.log('Fastshot ready on port '+port));

