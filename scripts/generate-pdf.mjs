import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium } from 'playwright';

const ROOT_DIR = resolve(import.meta.dirname, '..');
const DIST_DIR = join(ROOT_DIR, 'dist');
const OUTPUT_DIR = join(DIST_DIR, 'files');

const RAW_BASE = process.env.BASE_PATH ?? '/online-cv/';
const BASE_PATH = RAW_BASE === '/' ? '/' : `/${RAW_BASE.replace(/^\/+|\/+$/g, '')}/`;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

const TARGETS = [
  { route: '', filename: 'Efstathios-Iosifidis-Resume.pdf' },
  { route: 'roles/sre/', filename: 'Efstathios-Iosifidis-Resume-SRE.pdf' },
  { route: 'roles/analyst/', filename: 'Efstathios-Iosifidis-Resume-Analyst.pdf' },
];

/**
 * Start a lightweight in-process HTTP server for `dist/` mounted at `BASE_PATH`.
 */
function startStaticServer() {
  return new Promise((resolvePromise, reject) => {
    const server = createServer((req, res) => {
      try {
        const reqUrl = new URL(req.url ?? '/', 'http://127.0.0.1');
        let pathname = decodeURIComponent(reqUrl.pathname);

        if (BASE_PATH !== '/') {
          if (pathname === BASE_PATH.slice(0, -1)) {
            pathname = '/';
          } else if (pathname.startsWith(BASE_PATH)) {
            pathname = `/${pathname.slice(BASE_PATH.length)}`;
          } else {
            res.writeHead(404);
            res.end('Not found');
            return;
          }
        }

        const safePath = normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
        let filePath = join(DIST_DIR, safePath);

        if (existsSync(filePath) && statSync(filePath).isDirectory()) {
          filePath = join(filePath, 'index.html');
        }

        if (!existsSync(filePath) || !statSync(filePath).isFile()) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }

        const ext = extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
        const data = readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      } catch (err) {
        res.writeHead(500);
        res.end(err instanceof Error ? err.message : 'Internal Server Error');
      }
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (!addr || typeof addr === 'string') {
        reject(new Error('Failed to bind static server port'));
        return;
      }
      resolvePromise({ server, port: addr.port });
    });
  });
}

async function generatePdfs() {
  if (!existsSync(DIST_DIR)) {
    throw new Error(`dist/ directory not found at ${DIST_DIR}. Run "npm run build" first.`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  const { server, port } = await startStaticServer();
  let browser;

  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    for (const target of TARGETS) {
      const targetUrl = `http://127.0.0.1:${port}${BASE_PATH}${target.route}`;
      const outputPath = join(OUTPUT_DIR, target.filename);

      await page.goto(targetUrl, { waitUntil: 'networkidle' });
      await page.emulateMedia({ media: 'print', colorScheme: 'light' });
      await page.evaluate(async () => {
        document.documentElement.classList.remove('dark');
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      });

      await page.pdf({
        path: outputPath,
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
      });

      const sizeBytes = statSync(outputPath).size;
      console.log(`Generated ${outputPath} (${sizeBytes} bytes)`);
    }
  } finally {
    if (browser) {
      await browser.close();
    }
    await new Promise((res) => server.close(res));
  }
}

generatePdfs().catch((err) => {
  console.error('PDF generation failed:', err);
  process.exit(1);
});
