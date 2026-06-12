import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = join(projectRoot, 'dist');
const viteBin = join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');

let port = 5173;
const args = process.argv.slice(2);
for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === '--port' && args[index + 1]) port = Number(args[index + 1]);
  if (arg.startsWith('--port=')) port = Number(arg.split('=')[1]);
}

const build = spawnSync(process.execPath, [viteBin, 'build'], {
  cwd: projectRoot,
  env: process.env,
  stdio: 'inherit',
});

if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function toFilePath(url = '/') {
  const cleanUrl = decodeURIComponent(url.split('?')[0]);
  const requested = cleanUrl === '/' ? '/index.html' : cleanUrl;
  const filePath = normalize(join(distRoot, requested));
  return filePath.startsWith(distRoot) ? filePath : join(distRoot, 'index.html');
}

const server = createServer(async (request, response) => {
  let filePath = toFilePath(request.url);

  try {
    const info = await stat(filePath);
    if (info.isDirectory()) filePath = join(filePath, 'index.html');
  } catch {
    filePath = join(distRoot, 'index.html');
  }

  if (!existsSync(filePath)) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }

  const body = await readFile(filePath);
  response.writeHead(200, {
    'Content-Type': mimeTypes[extname(filePath)] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  response.end(body);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Close the old server and run npm run dev again.`);
    process.exit(1);
    return;
  }
  throw error;
});

server.on('listening', () => {
  console.log(`Satyam Academy running at http://localhost:${port}`);
});

server.listen(port, '0.0.0.0');
