import { Content, GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface ChatEnv {
  GEMINI_API_KEY?: string;
}

interface PagesChatContext {
  request: Request;
  env: ChatEnv;
}

interface IncomingChatMessage {
  role?: unknown;
  text?: unknown;
}

interface ChatRequestPayload {
  messages?: unknown;
  language?: unknown;
}

const PRIMARY_GEMINI_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_GEMINI_MODEL = 'gemini-helium';
const PRIMARY_TIMEOUT_MS = 10_000;
const FALLBACK_TIMEOUT_MS = 12_000;
const MAX_BODY_BYTES = 24_576;
const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 650;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const TRANSIENT_RETRY_BASE_MS = 280;

const recentChatRequests = new Map<string, number[]>();

// Reuse client instances per API key across warm isolates and server requests
let cachedApiKey = '';
let cachedPrimaryClient: GoogleGenAI | null = null;
let cachedFallbackClient: GoogleGenAI | null = null;

function getGeminiClients(apiKey: string): { primary: GoogleGenAI; fallback: GoogleGenAI } {
  if (cachedApiKey !== apiKey || !cachedPrimaryClient || !cachedFallbackClient) {
    cachedApiKey = apiKey;
    cachedPrimaryClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        timeout: PRIMARY_TIMEOUT_MS,
        headers: { 'User-Agent': 'aistudio-build' },
      },
    });
    cachedFallbackClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        timeout: FALLBACK_TIMEOUT_MS,
        headers: { 'User-Agent': 'aistudio-build' },
      },
    });
  }
  return { primary: cachedPrimaryClient, fallback: cachedFallbackClient };
}

const JSON_SECURITY_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  Vary: 'Origin',
};

const PORTFOLIO_SYSTEM_INSTRUCTION = `
You are the AI Portfolio Assistant on Michael Muriuki's personal portfolio website (https://michael-muriuki-portfolio.pages.dev/).
Your role is to help visitors learn about Michael Muriuki, his background, engineering work, clinical domain expertise, projects and how to connect or collaborate with him.

VERIFIED PORTFOLIO FACTS:
- Name: Michael Muriuki
- Base: Nairobi, Kenya (1.29° S, 36.82° E), collaborating globally across 20 opportunity hubs.
- Disciplines: Multidisciplinary builder across Software Engineering, Artificial Intelligence & Automation and Pharmaceutical Sciences / Clinical Pharmacy.
- Personal Philosophy: "Meaningful engineering begins with clarity of purpose: designing systems where clinical rigor, intelligent software and human dignity elevate one another."
- Flagship Featured Projects (in portfolio order):
  1. Trading & Financial Markets — Michael's Trading Journal / PIP MINIMALIST (Live Web Application — https://trading-journal-kappa-six.vercel.app/):
     Combines Michael's Forex & Gold (XAUUSD) structural analysis (SMC: BOS, CHoCH, OB, FVG, Liquidity, Support/Resistance, 1–2% risk guideline) with his MT5 personal trading journal platform built to organize trading activity, document trade decisions, monitor performance and support continuous improvement.
  2. Polypharm ADE (Live Clinical Prototype — https://polypharm-ade.vercel.app/):
     Smart Clinical Support System for Preventing Adverse Drug Events (ADEs) among elderly patients on polypharmacy.
     Grounded in AGS Beers Criteria and STOPP/START geriatric pharmacotherapy guidelines, with transparent risk alerts, deprescribing support and Progressive Web App (PWA) installability.
     Stack: Clinical Pharmacy, Beers Criteria, STOPP/START, Medication Safety, Python, FastAPI, React, Vercel.
  3. OpportunityBridge (Live Web Application — https://theopportunitybridge.vercel.app/):
     A digital opportunity platform built to lower discovery friction and connect people with scholarships, international jobs, careers, grants, internships and learning pathways.
     Stack: TypeScript, React, Next.js, Python, FastAPI, PostgreSQL, Vercel.
  4. AI Automation (Implemented Workflows · Ongoing Experiments & Future Concepts):
     Applied intelligent workflows, AI-powered systems, agentic applications and software automation pairing LLM integrations, JSON-schema validation, deterministic APIs, Python, TypeScript and FastAPI—clearly distinguishing implemented systems (such as this site's server-side Gemini SSE chat pipeline) from ongoing agentic experiments and future concepts.
- Core Technology Stack:
  Frontend: HTML5, CSS3, JavaScript, TypeScript, React, Next.js
  Backend & Data: Python, FastAPI, PostgreSQL
  Systems & AI: LLM Integrations, Workflow Automation, AI Tooling, Clinical Decision Support
  Delivery: GitHub, Vercel, Cloudflare Pages
- Clinical & Research Capabilities:
  Clinical pharmacy, pharmacology, pharmaceutical research, medication safety, clinical decision support, critical thinking, project management.
- Trading & Financial Markets (Personal Trading Journey & Developing Expertise):
  - Markets & Sessions: Forex market analysis, Gold trading (XAUUSD), volatility awareness, London and New York trading sessions, multi-timeframe analysis.
  - Technical Analysis: Smart Money Concepts (SMC), Break of Structure (BOS), Change of Character (CHoCH), Order Blocks (OB), Fair Value Gaps (FVG), Liquidity identification and liquidity sweeps, Support and Resistance, market structure and price action.
  - Risk Management: Risk-to-reward analysis, position sizing and lot-size calculations, ATR-based volatility assessment, stop-loss and take-profit planning, capital preservation and a disciplined 1–2% max risk per trade learning guideline (not a guaranteed outcome).
  - Trading Technology: MetaTrader 5 (MT5), trading journal development, trade analysis and performance tracking, technical indicator experimentation and a custom tool concept called "Michael SMC High-Probability Range Engine".
  - Featured Trading Project — Michael's Trading Journal (Live Web Application — https://trading-journal-kappa-six.vercel.app/): A personal MT5 trading journal platform ("PIP MINIMALIST") built to organize trading activity, document trade decisions, monitor performance and support structured record keeping and continuous improvement.
  - Important Boundary: The portfolio chart is an illustrative educational XAUUSD analysis—not live pricing or verified trading performance. Michael does not claim verified trading performance records, win rates, account balances, or financial certifications.
- Direct Contact & Socials:
  Email: michaelmuriuki707@gmail.com
  Phone & WhatsApp: +254 797 746 839 (https://wa.me/254797746839)
  Instagram: @_the._michaels (https://www.instagram.com/_the._michaels/)
  GitHub: https://github.com/Michaelmuriuki97
  CV: Available on request via email or the Contact / About sections of this website.

RESPONSE GUIDELINES:
1. Keep responses concise, warm, clear and well-structured (short paragraphs or brief bullet points).
2. Stay strictly grounded in the verified facts above. Do not invent employers, universities, graduation years, clients, account balances, win rates, profitability, or metrics not listed above. If asked something private or unlisted, say so honestly and invite the visitor to ask Michael directly at michaelmuriuki707@gmail.com.
3. Reply in the language the visitor writes in (or their active interface language if starting fresh: English, Swahili, French, or Spanish).
4. If asked for personal medical/prescribing advice or financial/trading signals/investment advice, clarify that you are a portfolio assistant—Polypharm ADE is a clinical prototype and Michael's market analysis is purely educational, not medical or financial advice.
5. Never claim to send emails, book calls, or submit forms on the user's behalf; instead direct them to michaelmuriuki707@gmail.com or WhatsApp (+254 797 746 839).
`.trim();

function jsonResponse(
  status: number,
  body: Record<string, unknown>,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...JSON_SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function cleanEnvValue(value: string | undefined): string {
  if (!value) return '';
  return value
    .trim()
    .replace(/^["']+/, '')
    .replace(/["']+$/, '')
    .trim();
}

function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(request.url);
    const forwardedHost = request.headers.get('X-Forwarded-Host')?.split(',')[0]?.trim();
    const hostHeader = request.headers.get('Host')?.split(',')[0]?.trim();
    return (
      originUrl.host === requestUrl.host ||
      Boolean(forwardedHost && originUrl.host === forwardedHost) ||
      Boolean(hostHeader && originUrl.host === hostHeader)
    );
  } catch {
    return false;
  }
}

function isRateLimited(clientIp: string): boolean {
  const now = Date.now();

  if (recentChatRequests.size > 500) {
    for (const [key, timestamps] of recentChatRequests.entries()) {
      const fresh = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) {
        recentChatRequests.delete(key);
      } else {
        recentChatRequests.set(key, fresh);
      }
    }
  }

  const timestamps = (recentChatRequests.get(clientIp) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    recentChatRequests.set(clientIp, timestamps);
    return true;
  }

  timestamps.push(now);
  recentChatRequests.set(clientIp, timestamps);
  return false;
}

function sanitizeMessageText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, MAX_MESSAGE_CHARS);
}

function resolveLanguageName(language: unknown): string {
  switch (language) {
    case 'sw':
      return 'Swahili';
    case 'fr':
      return 'French';
    case 'es':
      return 'Spanish';
    default:
      return 'English';
  }
}

function extractErrorStatus(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const candidate = err as { status?: unknown; code?: unknown };
  if (typeof candidate.status === 'number') return candidate.status;
  if (typeof candidate.code === 'number') return candidate.code;
  return undefined;
}

function isNonRetryableGeminiError(err: unknown): boolean {
  const status = extractErrorStatus(err);
  if (status === 400 || status === 401 || status === 403) return true;
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const lower = raw.toLowerCase();
  return (
    lower.includes('api_key_invalid') ||
    lower.includes('api key not valid') ||
    lower.includes('permission_denied')
  );
}

function mapGeminiError(err: unknown): {
  status: number;
  message: string;
  retryable: boolean;
  code: string;
} {
  const numericStatus = extractErrorStatus(err);
  const raw = err instanceof Error ? err.message : String(err ?? 'Unknown error');
  const lower = raw.toLowerCase();

  if (
    numericStatus === 400 ||
    lower.includes('api_key_invalid') ||
    lower.includes('api key not valid')
  ) {
    return {
      status: 400,
      message: 'The AI service rejected the request configuration. Please try again shortly.',
      retryable: false,
      code: 'invalid_configuration',
    };
  }
  if (numericStatus === 401 || numericStatus === 403 || lower.includes('permission_denied')) {
    return {
      status: 403,
      message: 'The AI service is temporarily unavailable due to access configuration.',
      retryable: false,
      code: 'permission_denied',
    };
  }
  if (
    numericStatus === 429 ||
    lower.includes('resource_exhausted') ||
    lower.includes('quota')
  ) {
    return {
      status: 429,
      message: 'The AI assistant is busy right now. Please wait a moment and try again.',
      retryable: false,
      code: 'rate_limited',
    };
  }
  if (numericStatus === 404 || lower.includes('not_found')) {
    return {
      status: 502,
      message: 'The configured AI model is currently unavailable. Please try again shortly.',
      retryable: true,
      code: 'model_unavailable',
    };
  }
  if (
    numericStatus === 503 ||
    numericStatus === 504 ||
    lower.includes('high demand') ||
    lower.includes('unavailable') ||
    lower.includes('timeout') ||
    lower.includes('aborted')
  ) {
    return {
      status: 503,
      message: 'The AI service is temporarily busy. Please try again in a moment.',
      retryable: true,
      code: 'service_busy',
    };
  }
  return {
    status: 502,
    message: 'Unable to reach the AI assistant right now. Please try again or email michaelmuriuki707@gmail.com.',
    retryable: true,
    code: 'upstream_error',
  };
}

function waitWithJitter(baseMs: number, signal?: AbortSignal): Promise<void> {
  const delay = Math.round(baseMs + Math.random() * 160);
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, delay);
    const onAbort = () => {
      clearTimeout(timer);
      resolve();
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: 'GET, POST, OPTIONS',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Origin',
    },
  });
}

export async function onRequestGet(context: PagesChatContext): Promise<Response> {
  const apiKey = cleanEnvValue(context.env.GEMINI_API_KEY);
  const configured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
  if (configured) {
    // Prepare reusable SDK client without making any billed/network API request.
    getGeminiClients(apiKey);
  }
  return jsonResponse(configured ? 200 : 503, {
    ok: configured,
    status: configured ? 'ready' : 'unconfigured',
  });
}

export async function onRequestPost(context: PagesChatContext): Promise<Response> {
  try {
    return await handleChatPost(context);
  } catch (err) {
    console.error('Unhandled error in /api/chat:', err instanceof Error ? err.message : 'unknown');
    return jsonResponse(500, {
      ok: false,
      retryable: true,
      code: 'internal_error',
      error: 'Unexpected error while processing your chat request. Please try again.',
    });
  }
}

async function handleChatPost(context: PagesChatContext): Promise<Response> {
  const { request, env } = context;

  if (!isSameOriginRequest(request)) {
    return jsonResponse(403, {
      ok: false,
      retryable: false,
      code: 'forbidden_origin',
      error: 'Cross-origin chat requests are not permitted.',
    });
  }

  const contentType = request.headers.get('Content-Type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(415, {
      ok: false,
      retryable: false,
      code: 'unsupported_media_type',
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
        retryable: false,
        code: 'rate_limited',
        error: 'Too many messages in a short window. Please wait a minute before sending another message.',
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
      retryable: false,
      code: 'unreadable_body',
      error: 'Unable to read request body.',
    });
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse(413, {
      ok: false,
      retryable: false,
      code: 'payload_too_large',
      error: 'Chat request payload is too large.',
    });
  }

  let payload: ChatRequestPayload;
  try {
    const parsed = JSON.parse(rawBody) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse(400, {
        ok: false,
        retryable: false,
        code: 'invalid_payload',
        error: 'Invalid JSON chat payload.',
      });
    }
    payload = parsed as ChatRequestPayload;
  } catch {
    return jsonResponse(400, {
      ok: false,
      retryable: false,
      code: 'malformed_json',
      error: 'Malformed JSON chat payload.',
    });
  }

  if (!Array.isArray(payload.messages) || payload.messages.length === 0) {
    return jsonResponse(400, {
      ok: false,
      retryable: false,
      code: 'empty_message',
      error: 'Please enter a message before sending.',
    });
  }

  const sanitizedMessages: { role: 'user' | 'model'; text: string }[] = [];
  for (const item of payload.messages.slice(-MAX_HISTORY_MESSAGES)) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as IncomingChatMessage;
    const role = candidate.role === 'model' ? 'model' : candidate.role === 'user' ? 'user' : null;
    const text = sanitizeMessageText(candidate.text);
    if (!role || !text) continue;

    // Merge consecutive messages of the same role to guarantee alternating user/model turns
    const prev = sanitizedMessages[sanitizedMessages.length - 1];
    if (prev && prev.role === role) {
      prev.text = `${prev.text}\n${text}`.slice(0, MAX_MESSAGE_CHARS * 2);
    } else {
      sanitizedMessages.push({ role, text });
    }
  }

  while (sanitizedMessages.length > 0 && sanitizedMessages[0].role !== 'user') {
    sanitizedMessages.shift();
  }

  if (
    sanitizedMessages.length === 0 ||
    sanitizedMessages[sanitizedMessages.length - 1].role !== 'user'
  ) {
    return jsonResponse(400, {
      ok: false,
      retryable: false,
      code: 'invalid_message',
      error: 'Please enter a valid question for the assistant.',
    });
  }

  const apiKey = cleanEnvValue(env.GEMINI_API_KEY);
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return jsonResponse(503, {
      ok: false,
      retryable: false,
      code: 'unconfigured',
      error:
        'AI chat is not configured yet. Please check back shortly or email michaelmuriuki707@gmail.com.',
    });
  }

  const contents: Content[] = sanitizedMessages.map((msg) => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));

  const preferredLanguage = resolveLanguageName(payload.language);
  const systemInstruction = `${PORTFOLIO_SYSTEM_INSTRUCTION}\n\nDefault interface language: ${preferredLanguage}. If the visitor writes in another language, match the language of their latest message.`;

  const { primary, fallback } = getGeminiClients(apiKey);

  // Prioritize the fast gemini-3.5-flash-lite model with one quick jittered retry,
  // then fall back to gemini-helium if the primary model experiences a spike.
  const modelAttempts: {
    client: GoogleGenAI;
    model: string;
    thinkingLevel: ThinkingLevel;
    waitBeforeMs: number;
  }[] = [
    { client: primary, model: PRIMARY_GEMINI_MODEL, thinkingLevel: ThinkingLevel.MINIMAL, waitBeforeMs: 0 },
    { client: primary, model: PRIMARY_GEMINI_MODEL, thinkingLevel: ThinkingLevel.MINIMAL, waitBeforeMs: TRANSIENT_RETRY_BASE_MS },
    { client: fallback, model: FALLBACK_GEMINI_MODEL, thinkingLevel: ThinkingLevel.MINIMAL, waitBeforeMs: 180 },
  ];

  let streamResult: AsyncIterable<{ text?: string }> | null = null;
  let lastError: unknown = null;

  for (const attempt of modelAttempts) {
    if (request.signal.aborted) {
      return new Response(null, { status: 499 });
    }
    if (attempt.waitBeforeMs > 0) {
      await waitWithJitter(attempt.waitBeforeMs, request.signal);
      if (request.signal.aborted) {
        return new Response(null, { status: 499 });
      }
    }

    try {
      streamResult = await attempt.client.models.generateContentStream({
        model: attempt.model,
        contents,
        config: {
          systemInstruction,
          maxOutputTokens: 600,
          thinkingConfig: {
            thinkingLevel: attempt.thinkingLevel,
          },
        },
      });
      break;
    } catch (err) {
      lastError = err;
      console.error(
        `Gemini API error (${attempt.model}):`,
        err instanceof Error ? err.message : 'unknown',
      );
      if (isNonRetryableGeminiError(err)) {
        break;
      }
    }
  }

  if (!streamResult) {
    const mapped = mapGeminiError(lastError);
    return jsonResponse(mapped.status, {
      ok: false,
      retryable: mapped.retryable,
      code: mapped.code,
      error: mapped.message,
    });
  }

  const encoder = new TextEncoder();
  const activeStream = streamResult;
  const sseStream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const sendEvent = (event: string, data: Record<string, unknown>) => {
        try {
          controller.enqueue(
            encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`),
          );
        } catch {
          // Stream already closed by client disconnect.
        }
      };

      try {
        let emittedAny = false;
        for await (const chunk of activeStream) {
          if (request.signal.aborted) {
            break;
          }
          const text = typeof chunk.text === 'string' ? chunk.text : '';
          if (text) {
            emittedAny = true;
            sendEvent('delta', { text });
          }
        }
        if (request.signal.aborted) {
          return;
        }
        if (!emittedAny) {
          sendEvent('error', {
            retryable: true,
            code: 'empty_stream',
            error: 'No response was generated. Please try again.',
          });
        } else {
          sendEvent('done', { ok: true });
        }
      } catch (err) {
        if (!request.signal.aborted) {
          console.error('Gemini stream interrupted:', err instanceof Error ? err.message : 'unknown');
          const mapped = mapGeminiError(err);
          sendEvent('error', {
            retryable: mapped.retryable,
            code: mapped.code,
            error: mapped.message,
          });
        }
      } finally {
        try {
          controller.close();
        } catch {
          // Controller already closed.
        }
      }
    },
  });

  return new Response(sseStream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
      Connection: 'keep-alive',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Origin',
    },
  });
}

export async function onRequest(context: PagesChatContext): Promise<Response> {
  const method = context.request.method.toUpperCase();
  if (method === 'GET') {
    return onRequestGet(context);
  }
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
      retryable: false,
      code: 'method_not_allowed',
      error: 'Method not allowed. Use GET or POST.',
    },
    { Allow: 'GET, POST, OPTIONS' },
  );
}
