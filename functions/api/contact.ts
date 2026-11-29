export interface Env {
  BREVO_API_KEY?: string;
  CONTACT_RECIPIENT?: string;
  CONTACT_SENDER?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
}

const BREVO_EMAIL_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';
const MAX_BODY_BYTES = 32_768;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const recentSubmissions = new Map<string, number[]>();

const SECURITY_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function jsonResponse(
  status: number,
  body: Record<string, unknown>,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function isRateLimited(clientIp: string): boolean {
  const now = Date.now();

  if (recentSubmissions.size > 500) {
    for (const [key, timestamps] of recentSubmissions.entries()) {
      const fresh = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) {
        recentSubmissions.delete(key);
      } else {
        recentSubmissions.set(key, fresh);
      }
    }
  }

  const timestamps = (recentSubmissions.get(clientIp) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    recentSubmissions.set(clientIp, timestamps);
    return true;
  }

  timestamps.push(now);
  recentSubmissions.set(clientIp, timestamps);
  return false;
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\r\n\0<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMessage(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\0/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 160) return false;
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function countUrls(text: string): number {
  const matches = text.match(/(?:https?:\/\/|www\.)\S+/gi);
  return matches ? matches.length : 0;
}

function cleanEnvValue(value: string | undefined): string {
  if (!value) return '';
  return value
    .trim()
    .replace(/^["']+/, '')
    .replace(/["']+$/, '')
    .trim();
}

function parseSenderConfig(rawSender: string | undefined): {
  email: string;
  name: string;
} | null {
  const cleaned = cleanEnvValue(rawSender).replace(/[\r\n]+/g, ' ').trim();
  if (!cleaned) return null;

  const namedMatch = cleaned.match(/^(.+?)\s*<([^<>]+)>$/);
  if (namedMatch) {
    const rawName = cleanEnvValue(namedMatch[1]);
    const name = sanitizeSingleLine(rawName, 80) || 'Michael Muriuki Portfolio';
    const email = cleanEnvValue(namedMatch[2]);
    return isValidEmail(email) ? { email, name } : null;
  }

  const trailingEmailMatch = cleaned.match(/^(.+?)\s+([^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,})$/);
  if (trailingEmailMatch) {
    const name = sanitizeSingleLine(cleanEnvValue(trailingEmailMatch[1]), 80) || 'Michael Muriuki Portfolio';
    const email = cleanEnvValue(trailingEmailMatch[2]);
    return isValidEmail(email) ? { email, name } : null;
  }

  return isValidEmail(cleaned)
    ? { email: cleaned, name: 'Michael Muriuki Portfolio' }
    : null;
}

function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(request.url);
    return originUrl.host === requestUrl.host;
  } catch {
    return false;
  }
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: 'POST, OPTIONS',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  try {
    return await handleContactPost(context);
  } catch (err) {
    console.error('Unhandled error in /api/contact:', err instanceof Error ? err.message : 'unknown');
    return jsonResponse(500, {
      ok: false,
      error: 'Unexpected server error while sending your message. Please email michaelmuriuki707@gmail.com directly.',
    });
  }
}

async function handleContactPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  if (!isSameOriginRequest(request)) {
    return jsonResponse(403, {
      ok: false,
      error: 'Cross-origin contact submissions are not permitted.',
    });
  }

  const contentType = request.headers.get('Content-Type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(415, {
      ok: false,
      error: 'Unsupported content type. Expected application/json.',
    });
  }

  const clientIp =
    request.headers.get('CF-Connecting-IP')?.trim() ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return jsonResponse(
      429,
      {
        ok: false,
        error:
          'Too many messages sent in a short window. Please wait a minute and try again.',
      },
      { 'Retry-After': '60' },
    );
  }

  let rawBody = '';
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse(400, {
      ok: false,
      error: 'Unable to read request body.',
    });
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse(413, {
      ok: false,
      error: 'Message payload is too large.',
    });
  }

  let body: ContactPayload;
  try {
    const parsed = JSON.parse(rawBody) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse(400, {
        ok: false,
        error: 'Invalid JSON request payload.',
      });
    }
    body = parsed as ContactPayload;
  } catch {
    return jsonResponse(400, {
      ok: false,
      error: 'Malformed JSON request payload.',
    });
  }

  // Honeypot check: reject automated bots without claiming delivery
  if (
    typeof body.companyWebsite === 'string' &&
    body.companyWebsite.trim().length > 0
  ) {
    return jsonResponse(400, {
      ok: false,
      error: 'Your submission could not be verified. Please try again.',
    });
  }

  const name = sanitizeSingleLine(body.name, 120);
  const email = sanitizeSingleLine(body.email, 160);
  const subject = sanitizeSingleLine(body.subject, 160);
  const message = sanitizeMessage(body.message, 3000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) {
    fieldErrors.name = 'Please enter your full name.';
  }
  if (!isValidEmail(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    fieldErrors.subject = 'Please add a short subject line.';
  }
  if (message.length < 10) {
    fieldErrors.message = 'Please share at least a brief note (10+ characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return jsonResponse(400, {
      ok: false,
      error: 'Please review the highlighted fields.',
      fieldErrors,
    });
  }

  if (countUrls(message) >= 4) {
    return jsonResponse(400, {
      ok: false,
      error: 'Please reduce the number of links in your message and try again.',
      fieldErrors: {
        message: 'Too many links detected in message.',
      },
    });
  }

  const brevoApiKey = cleanEnvValue(env.BREVO_API_KEY);
  const recipientEmail = cleanEnvValue(env.CONTACT_RECIPIENT);
  const senderConfig = parseSenderConfig(env.CONTACT_SENDER);

  if (!brevoApiKey || !isValidEmail(recipientEmail) || !senderConfig) {
    const missingOrInvalid: string[] = [];
    if (!brevoApiKey) missingOrInvalid.push('BREVO_API_KEY');
    if (!isValidEmail(recipientEmail)) missingOrInvalid.push('CONTACT_RECIPIENT');
    if (!senderConfig) missingOrInvalid.push('CONTACT_SENDER');

    console.error('Contact email configuration incomplete:', {
      missingOrInvalid,
    });
    return jsonResponse(503, {
      ok: false,
      error: `Contact email delivery is not fully configured (${missingOrInvalid.join(', ')}). Please email michaelmuriuki707@gmail.com directly.`,
    });
  }

  const sentAt = new Date().toISOString();
  const textContent = [
    'New portfolio contact submission',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    `Sent At: ${sentAt}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #15151b; line-height: 1.6; max-width: 640px; margin: 0 auto; padding: 24px;">
      <h2 style="margin: 0 0 16px; color: #4A071F;">New Portfolio Contact Inquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; font-weight: 600; width: 100px;">Name</td>
          <td style="padding: 8px 0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Email</td>
          <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Subject</td>
          <td style="padding: 8px 0;">${escapeHtml(subject)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Sent At</td>
          <td style="padding: 8px 0;">${escapeHtml(sentAt)}</td>
        </tr>
      </table>
      <div style="padding: 16px; border-radius: 8px; background-color: #f6f5f9; border: 1px solid #e4e1ec; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `.trim();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);

  try {
    const brevoResponse = await fetch(BREVO_EMAIL_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'api-key': brevoApiKey,
      },
      body: JSON.stringify({
        sender: {
          name: senderConfig.name,
          email: senderConfig.email,
        },
        to: [
          {
            email: recipientEmail,
            name: 'Michael Muriuki',
          },
        ],
        replyTo: {
          email,
          name,
        },
        subject: `[Portfolio Inquiry] ${subject}`,
        textContent,
        htmlContent,
      }),
      signal: controller.signal,
    });

    const responseText = await brevoResponse.text();
    let providerBody: {
      messageId?: string;
      messageIds?: string[];
      message?: string;
      code?: string;
    } | null = null;
    if (responseText) {
      try {
        providerBody = JSON.parse(responseText) as {
          messageId?: string;
          messageIds?: string[];
          message?: string;
          code?: string;
        };
      } catch {
        providerBody = null;
      }
    }

    const confirmedId =
      providerBody?.messageId ||
      (Array.isArray(providerBody?.messageIds) ? providerBody.messageIds[0] : undefined);

    if (!brevoResponse.ok || !confirmedId) {
      console.error('Brevo delivery failed with status:', brevoResponse.status, providerBody?.code);
      const detailHint =
        brevoResponse.status === 401
          ? 'Email provider authentication failed (check BREVO_API_KEY).'
          : brevoResponse.status === 400
            ? 'Email sender or recipient was rejected by provider (verify CONTACT_SENDER in Brevo).'
            : `Email provider returned status ${brevoResponse.status}.`;
      return jsonResponse(502, {
        ok: false,
        error: `Unable to deliver your message (${detailHint}) Please email michaelmuriuki707@gmail.com directly.`,
      });
    }

    return jsonResponse(200, {
      ok: true,
      messageId: confirmedId,
      receivedAt: sentAt,
      message: `Thank you, ${name}. Your message has been delivered to Michael Muriuki.`,
    });
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    console.error(
      isTimeout
        ? 'Brevo request timed out.'
        : 'Brevo request failed due to network error.',
    );
    return jsonResponse(502, {
      ok: false,
      error:
        'Email delivery encountered a network issue. Please try again or email michaelmuriuki707@gmail.com directly.',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const method = context.request.method.toUpperCase();
  if (method === 'POST') {
    return onRequestPost(context);
  }
  if (method === 'OPTIONS') {
    return onRequestOptions();
  }
  return jsonResponse(
    405,
    {
      ok: false,
      error: 'Method not allowed. Use POST.',
    },
    { Allow: 'POST, OPTIONS' },
  );
}
