import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { onRequestPost } from './functions/api/contact.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function createServer() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.text({ type: '*/*', limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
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

    const host = req.get('host') || `localhost:${PORT}`;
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
    const clientIp =
      (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      'unknown';
    headers.set('X-Forwarded-For', clientIp);

    const rawBody = typeof req.body === 'string' ? req.body : '';
    const webRequest = new Request(`${proto}://${host}/api/contact`, {
      method: 'POST',
      headers,
      body: rawBody,
    });

    const response = await onRequestPost({
      request: webRequest,
      env: {
        BREVO_API_KEY: process.env.BREVO_API_KEY,
        CONTACT_RECIPIENT: process.env.CONTACT_RECIPIENT,
        CONTACT_SENDER: process.env.CONTACT_SENDER,
      },
    });

    const responseText = await response.text();
    res.status(response.status);
    response.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });
    res.send(responseText);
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
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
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
