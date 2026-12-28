import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const exhibitsRoot = path.join(repoRoot, 'exhibits');
const commissionsRoot = path.join(repoRoot, 'commissions');

const MIME_TYPES = {
  '.json': 'application/json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.txt': 'text/plain; charset=utf-8',
};

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

/**
 * Vite plugin serving canonical ../exhibits/* packages directly in dev
 * and copying them into dist/exhibits/* during production build.
 */
function serveCanonicalExhibits() {
  let isBuild = false;
  const serveRoot = (rootDir) => (req, res, next) => {
    let cleanUrl;
    try {
      cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);
    } catch {
      res.statusCode = 400;
      res.end('Bad Request');
      return;
    }
    const target = path.resolve(rootDir, '.' + cleanUrl);
    if (target !== rootDir && !target.startsWith(rootDir + path.sep)) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }
    if (fs.existsSync(target) && fs.statSync(target).isFile()) {
      const ext = path.extname(target).toLowerCase();
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      res.setHeader('Cache-Control', 'no-cache');
      fs.createReadStream(target).pipe(res);
      return;
    }
    next();
  };
  return {
    name: 'serve-canonical-exhibits',
    configResolved(cfg) {
      isBuild = cfg.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use('/exhibits', serveRoot(exhibitsRoot));
      server.middlewares.use('/commissions', serveRoot(commissionsRoot));
    },
    closeBundle() {
      if (!isBuild) return;
      const distExhibits = path.join(__dirname, 'dist', 'exhibits');
      if (fs.existsSync(exhibitsRoot)) {
        copyDirRecursive(exhibitsRoot, distExhibits);
      }
      const gapRuntime = path.join(commissionsRoot, 'museum-in-the-gap', 'runtime');
      if (fs.existsSync(gapRuntime)) {
        copyDirRecursive(gapRuntime, path.join(__dirname, 'dist', 'commissions', 'museum-in-the-gap', 'runtime'));
      }
      const hubRuntime = path.join(commissionsRoot, 'festival-hub', 'runtime');
      if (fs.existsSync(hubRuntime)) {
        copyDirRecursive(hubRuntime, path.join(__dirname, 'dist', 'commissions', 'festival-hub', 'runtime'));
      }
      fs.writeFileSync(path.join(__dirname, 'dist', '.nojekyll'), '');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [serveCanonicalExhibits()],
  resolve: {
    alias: {
      '@shared': path.join(repoRoot, 'shared'),
    },
  },
  server: {
    port: 5173,
    fs: {
      allow: [repoRoot],
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
  },
});
