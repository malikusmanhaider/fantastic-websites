import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { exec } from 'node:child_process';

const preferredPort = Number(process.env.PORT || 4184);
const server = http.createServer(async (req, res) => {
  if (!['/', '/index.html'].includes(req.url.split('?')[0])) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  try {
    const html = await readFile(new URL('./dist/index.html', import.meta.url));
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(html);
  } catch {
    res.writeHead(503);
    res.end('Run npm run assets and npm run build first');
  }
});

function startServer(port) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && port !== 0) startServer(0);
    else throw err;
  });
  server.listen(port, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${server.address().port}`;
    console.log(`Fastshot is running at ${url}`);
    if (process.env.NO_OPEN !== '1') exec(`start "" "${url}"`);
  });
}

startServer(preferredPort);

