import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { onRequestPost } from './functions/api/contact.ts';
import { onRequest as onChatRequest } from './functions/api/chat.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function buildWebRequest(
  req: express.Request,
  res: express.Response,
  routePath: string,
): Request {
  const forwardedHost = (req.headers['x-forwarded-host'] as string | undefined)
    ?.split(',')[0]
    ?.trim();
  const host = forwardedHost || req.get('host') || `localhost:${PORT}`;
  const proto =
    (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0]?.trim() ||
    req.protocol ||
    'http';

  const headers = new Headers();
  if (req.headers['content-type']) {
    headers.set('Content-Type', String(req.headers['content-type']));
  }
  if (req.headers['origin']) {
    headers.set('Origin', String(req.headers['origin']));
  }
  if (forwardedHost) {
    headers.set('X-Forwarded-Host', forwardedHost);
  }
  const clientIp =
    (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
    req.socket.remoteAddress ||
    'unknown';
  headers.set('X-Forwarded-For', clientIp);

  const method = req.method.toUpperCase();
  const rawBody =
    method === 'GET' || method === 'HEAD' || typeof req.body !== 'string' ? undefined : req.body;
  const hostHeader = req.get('host');
  if (hostHeader) {
    headers.set('Host', hostHeader);
  }
  const abortController = new AbortController();
  res.on('close', () => {
    if (!res.writableEnded) {
      abortController.abort();
    }
  });

  return new Request(`${proto}://${host}${routePath}`, {
    method,
    headers,
    body: rawBody,
    signal: abortController.signal,
  });
}

async function sendWebResponse(
  _req: express.Request,
  res: express.Response,
  response: Response,
) {
  res.status(response.status);
  response.headers.forEach((value, key) => {
    if (key.toLowerCase() !== 'connection' && key.toLowerCase() !== 'transfer-encoding') {
      res.setHeader(key, value);
    }
  });

  const contentType = response.headers.get('Content-Type') ?? '';
  if (contentType.includes('text/event-stream') && response.body) {
    res.flushHeaders?.();
    const reader = response.body.getReader();
    let closed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        closed = true;
        reader.cancel().catch(() => {});
      }
    });

    try {
      while (!closed) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value && !res.writableEnded) {
          res.write(Buffer.from(value));
        }
      }
    } catch {
      // Client disconnected mid-stream.
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
    return;
  }

  if (response.status === 204 || response.status === 499) {
    res.end();
    return;
  }

  const responseText = await response.text();
  res.send(responseText);
}

async function createServer() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.text({ type: '*/*', limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
    );
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ ok: true, status: 'healthy' });
  });

  // Development/preview mirror of functions/api/contact.ts.
  // Never simulates delivery: forwards through the exact same Brevo validation/delivery handler.
  app.all('/api/contact', async (req, res) => {
    const method = req.method.toUpperCase();
    if (method === 'OPTIONS') {
      res.setHeader('Allow', 'POST, OPTIONS');
      res.status(204).end();
      return;
    }
    if (method !== 'POST') {
      res.setHeader('Allow', 'POST, OPTIONS');
      res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.' });
      return;
    }

    const webRequest = buildWebRequest(req, res, '/api/contact');
    const response = await onRequestPost({
      request: webRequest,
      env: {
        BREVO_API_KEY: process.env.BREVO_API_KEY,
        CONTACT_RECIPIENT: process.env.CONTACT_RECIPIENT,
        CONTACT_SENDER: process.env.CONTACT_SENDER,
      },
    });
    await sendWebResponse(req, res, response);
  });

  // Development/preview mirror of functions/api/chat.ts for the Gemini AI assistant.
  app.all('/api/chat', async (req, res) => {
    const webRequest = buildWebRequest(req, res, '/api/chat');
    const response = await onChatRequest({
      request: webRequest,
      env: {
        GEMINI_API_KEY: process.env.GEMINI_API_KEY,
      },
    });
    await sendWebResponse(req, res, response);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      if (cleanPath === '/' || cleanPath === '/index.html') {
        const indexHtml = path.join(distDir, 'index.html');
        if (fs.existsSync(indexHtml)) {
          res.sendFile(indexHtml);
        } else {
          res.status(404).send('Build output not found.');
        }
        return;
      }

      const routeKey = cleanPath.replace(/^\/+/, '').replace(/\.html$/i, '');
      const knownRouteHtml = new Set([
        'portfolio',
        'privacy-policy',
        'terms-and-conditions',
        'cookie-policy',
        'admin',
      ]);

      if (knownRouteHtml.has(routeKey)) {
        const targetHtml = path.join(distDir, `${routeKey}.html`);
        if (targetHtml.startsWith(distDir + path.sep) && fs.existsSync(targetHtml)) {
          res.sendFile(targetHtml);
          return;
        }
      }

      const notFoundHtml = path.join(distDir, '404.html');
      if (fs.existsSync(notFoundHtml)) {
        res.status(404).sendFile(notFoundHtml);
      } else {
        res.status(404).send('Page not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
