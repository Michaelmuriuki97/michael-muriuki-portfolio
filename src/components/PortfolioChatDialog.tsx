import { Fragment, RefObject, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

interface LocalizedDialogCopy {
  title: string;
  greeting: string;
  clearLabel: string;
  closeLabel: string;
  sendLabel: string;
  stopLabel: string;
  retryLabel: string;
  placeholder: string;
  inputAria: string;
  loadingAriaLabel: string;
  offlineMessage: string;
  connectionError: string;
  emptyReplyError: string;
  rateLimitError: string;
  busyError: string;
  startersHeading: string;
  starters: string[];
  disclaimer: string;
}

const CHAT_DIALOG_COPY: Record<Language, LocalizedDialogCopy> = {
  en: {
    title: 'Portfolio AI Assistant',
    greeting:
      "Hello. Ask me anything about Michael Muriuki, his Trading & Financial Markets work, Michael's Trading Journal, Polypharm ADE, OpportunityBridge, or AI Automation.",
    clearLabel: 'New chat',
    closeLabel: 'Close AI assistant',
    sendLabel: 'Send',
    stopLabel: 'Stop',
    retryLabel: 'Try again',
    placeholder: 'Ask about projects, trading, or skills...',
    inputAria: 'Message for AI assistant',
    loadingAriaLabel: 'Generating response',
    offlineMessage:
      'You are offline right now. Your message is saved here so you can send it once you reconnect.',
    connectionError:
      'Could not connect to the AI service right now. Please try again in a moment.',
    emptyReplyError: 'The AI assistant did not return a reply. Please try again.',
    rateLimitError: 'Too many requests in a short window. Please wait a moment and try again.',
    busyError: 'The AI service is temporarily busy. Please try again in a moment.',
    startersHeading: 'Suggested questions',
    starters: [
      'List Michael’s featured projects',
      'Tell me about his Trading Journal & XAUUSD focus',
      'Tell me about Polypharm ADE',
      'How can I collaborate with Michael?',
    ],
    disclaimer: 'Informational assistant only, not medical or financial advice.',
  },
  sw: {
    title: 'Msaidizi wa AI wa Wasifu',
    greeting:
      "Hujambo. Niulize chochote kuhusu Michael Muriuki, kazi yake ya Masoko ya Fedha, Michael's Trading Journal, Polypharm ADE, OpportunityBridge, au AI Automation.",
    clearLabel: 'Mazungumzo mapya',
    closeLabel: 'Funga msaidizi wa AI',
    sendLabel: 'Tuma',
    stopLabel: 'Simamisha',
    retryLabel: 'Jaribu tena',
    placeholder: 'Uliza kuhusu miradi au masoko...',
    inputAria: 'Ujumbe kwa msaidizi wa AI',
    loadingAriaLabel: 'Inaandaa jibu',
    offlineMessage:
      'Huna mtandao kwa sasa. Ujumbe wako umehifadhiwa ili uweze kuutuma mtandao ukirudi.',
    connectionError:
      'Haikuwezekana kuunganisha na huduma ya AI kwa sasa. Tafadhali jaribu tena baada ya muda mfupi.',
    emptyReplyError: 'Msaidizi wa AI hakurudisha jibu. Tafadhali jaribu tena.',
    rateLimitError: 'Maombi ni mengi kwa muda mfupi. Tafadhali subiri kidogo kisha ujaribu tena.',
    busyError: 'Huduma ya AI ina shughuli nyingi kwa sasa. Tafadhali jaribu tena baada ya muda.',
    startersHeading: 'Maswali yanayopendekezwa',
    starters: [
      'Orodhesha miradi mikuu ya Michael',
      'Nieleze kuhusu Trading Journal na XAUUSD',
      'Nieleze kuhusu Polypharm ADE',
      'Ninaweza kushirikiana na Michael vipi?',
    ],
    disclaimer: 'Msaidizi wa taarifa pekee, si ushauri wa kitabibu au kifedha.',
  },
  fr: {
    title: 'Assistant IA du Portfolio',
    greeting:
      "Bonjour. Posez-moi vos questions sur Michael Muriuki, son approche des marchés financiers, Michael's Trading Journal, Polypharm ADE, OpportunityBridge ou l’automatisation IA.",
    clearLabel: 'Nouvelle discussion',
    closeLabel: 'Fermer l’assistant IA',
    sendLabel: 'Envoyer',
    stopLabel: 'Arrêter',
    retryLabel: 'Réessayer',
    placeholder: 'Question sur les projets ou le trading...',
    inputAria: 'Message pour l’assistant IA',
    loadingAriaLabel: 'Génération de la réponse',
    offlineMessage:
      'Vous êtes hors ligne. Votre message reste enregistré afin de pouvoir être envoyé dès la reconnexion.',
    connectionError:
      'Connexion au service IA impossible pour le moment. Veuillez réessayer dans un instant.',
    emptyReplyError: 'L’assistant IA n’a renvoyé aucune réponse. Veuillez réessayer.',
    rateLimitError: 'Trop de requêtes en peu de temps. Veuillez patienter avant de réessayer.',
    busyError: 'Le service IA est temporairement occupé. Veuillez réessayer dans un instant.',
    startersHeading: 'Questions suggérées',
    starters: [
      'Quels sont les projets phares de Michael ?',
      'Parlez-moi de son Trading Journal & XAUUSD',
      'Parlez-moi de Polypharm ADE',
      'Comment collaborer avec Michael ?',
    ],
    disclaimer: 'Assistant informatif uniquement, pas un avis médical ou financier.',
  },
  es: {
    title: 'Asistente IA del Portafolio',
    greeting:
      "Hola. Pregúntame sobre Michael Muriuki, su enfoque en mercados financieros, Michael's Trading Journal, Polypharm ADE, OpportunityBridge o automatización con IA.",
    clearLabel: 'Nuevo chat',
    closeLabel: 'Cerrar asistente de IA',
    sendLabel: 'Enviar',
    stopLabel: 'Detener',
    retryLabel: 'Reintentar',
    placeholder: 'Pregunta sobre proyectos o trading...',
    inputAria: 'Mensaje para el asistente de IA',
    loadingAriaLabel: 'Generando respuesta',
    offlineMessage:
      'No hay conexión en este momento. Tu mensaje está guardado aquí para enviarlo cuando vuelvas a conectarte.',
    connectionError:
      'No se pudo conectar con el servicio de IA ahora mismo. Inténtalo de nuevo en un momento.',
    emptyReplyError: 'El asistente de IA no devolvió respuesta. Inténtalo de nuevo.',
    rateLimitError: 'Demasiadas solicitudes en poco tiempo. Espera un momento y vuelve a intentarlo.',
    busyError: 'El servicio de IA está temporalmente ocupado. Inténtalo de nuevo en un momento.',
    startersHeading: 'Preguntas sugeridas',
    starters: [
      '¿Cuáles son los proyectos destacados de Michael?',
      'Cuéntame sobre su Trading Journal y XAUUSD',
      'Cuéntame sobre Polypharm ADE',
      '¿Cómo puedo colaborar con Michael?',
    ],
    disclaimer: 'Solo asistente informativo, no constituye consejo médico ni financiero.',
  },
};

function createMessageId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokenRegex =
    /(\[[^\]]+\]\((?:https?:\/\/|mailto:)[^)\s]+\)|\*\*[^*]+\*\*|\*[^*\n]+\*|https?:\/\/[^\s)]+|mailto:[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const mdLinkMatch = token.match(/^\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)\s]+)\)$/);

    if (mdLinkMatch) {
      const label = mdLinkMatch[1];
      const href = mdLinkMatch[2];
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      parts.push(
        <a
          key={`md-${match.index}`}
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75 break-words"
        >
          {label}
        </a>,
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`b-${match.index}`} className="font-semibold text-[var(--fg-primary)]">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      parts.push(
        <em key={`i-${match.index}`} className="italic text-[var(--fg-primary)]">
          {token.slice(1, -1)}
        </em>,
      );
    } else if (token.startsWith('http://') || token.startsWith('https://')) {
      const cleanUrl = token.replace(/[.,;!?]+$/, '');
      const trailing = token.slice(cleanUrl.length);
      parts.push(
        <Fragment key={`u-${match.index}`}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75 break-all"
          >
            {cleanUrl}
          </a>
          {trailing}
        </Fragment>,
      );
    } else if (token.startsWith('mailto:') || token.includes('@')) {
      const email = token.replace(/^mailto:/, '').replace(/[.,;!?]+$/, '');
      const trailing = token.replace(/^mailto:/, '').slice(email.length);
      parts.push(
        <Fragment key={`e-${match.index}`}>
          <a
            href={`mailto:${email}`}
            className="text-[var(--fg-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:opacity-75 break-all"
          >
            {email}
          </a>
          {trailing}
        </Fragment>,
      );
    } else {
      parts.push(token);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 break-words">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={`sp-${index}`} className="h-1" aria-hidden="true" />;
        }

        const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
        if (bulletMatch) {
          return (
            <div key={`li-${index}`} className="flex items-start gap-2 pl-0.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]"
              />
              <span>{renderInlineFormatting(bulletMatch[1])}</span>
            </div>
          );
        }

        return <p key={`p-${index}`}>{renderInlineFormatting(trimmed)}</p>;
      })}
    </div>
  );
}

function SpatialOrbLoader({
  paused,
  ariaLabel,
}: {
  paused: boolean;
  ariaLabel: string;
}) {
  return (
    <div
      role="status"
      aria-label={ariaLabel}
      className="flex items-center justify-center py-1"
    >
      <div
        className="spatial-orb-stage"
        data-paused={paused ? 'true' : 'false'}
        aria-hidden="true"
      >
        <span className="spatial-orb-halo" />
        <span className="spatial-orb-ring spatial-orb-ring-a" />
        <span className="spatial-orb-ring spatial-orb-ring-b" />
        <span className="spatial-orb-shell">
          <span className="spatial-orb-core" />
        </span>
      </div>
    </div>
  );
}

const MAX_CLIENT_HISTORY_MESSAGES = 10;
const MAX_AUTO_RETRIES = 2;
const FIRST_TOKEN_TIMEOUT_MS = 16_000;
const STREAM_IDLE_TIMEOUT_MS = 30_000;

interface RequestFailure {
  message: string;
  retryable: boolean;
}

function isRetryableHttpStatus(status: number): boolean {
  return status === 408 || status === 502 || status === 503 || status === 504;
}

function getRetryDelayMs(attempt: number): number {
  const base = attempt === 0 ? 400 : 1000;
  const jitter = Math.floor(Math.random() * (attempt === 0 ? 200 : 300));
  return base + jitter;
}

function sleepWithSignal(ms: number, signal: AbortSignal): Promise<boolean> {
  if (signal.aborted) return Promise.resolve(false);
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      signal.removeEventListener('abort', handleAbort);
      resolve(true);
    }, ms);
    const handleAbort = () => {
      window.clearTimeout(timer);
      signal.removeEventListener('abort', handleAbort);
      resolve(false);
    };
    signal.addEventListener('abort', handleAbort, { once: true });
  });
}

interface PortfolioChatDialogProps {
  isOpen: boolean;
  onClose: () => void;
  launcherRef: RefObject<HTMLButtonElement | null>;
}

export function PortfolioChatDialog({
  isOpen,
  onClose,
  launcherRef,
}: PortfolioChatDialogProps) {
  const { language } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const copy = CHAT_DIALOG_COPY[language];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [isPageVisible, setIsPageVisible] = useState<boolean>(
    () => typeof document === 'undefined' || document.visibilityState === 'visible',
  );
  const [isOnline, setIsOnline] = useState<boolean>(
    () => typeof navigator === 'undefined' || navigator.onLine,
  );

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const inputValueRef = useRef(inputValue);
  inputValueRef.current = inputValue;
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    const handleVisibility = () => {
      setIsPageVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setErrorMessage((current) => (current === copy.offlineMessage ? null : current));
    };
    const handleOffline = () => {
      setIsOnline(false);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [copy.offlineMessage]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [messages, isStreaming, isOpen, reducedMotion]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        window.setTimeout(() => {
          launcherRef.current?.focus();
        }, 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, launcherRef, onClose]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const stopStreaming = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    inFlightRef.current = false;
    setIsStreaming(false);
  };

  const handleClearChat = () => {
    stopStreaming();
    setMessages([]);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    inputRef.current?.focus();
  };

  const sendMessage = async (rawText: string, forceReuseUserMessage = false) => {
    const trimmed = rawText.trim().slice(0, 600);
    if (!trimmed || isStreaming || inFlightRef.current) return;

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOnline(false);
      setErrorMessage(copy.offlineMessage);
      if (inputValueRef.current.trim() === '') {
        setInputValue(trimmed);
      }
      return;
    }

    inFlightRef.current = true;
    setErrorMessage(null);
    setLastFailedPrompt(null);

    const priorMessages = messages.filter((msg) => !msg.isError && msg.text.trim().length > 0);
    const lastPrior = priorMessages[priorMessages.length - 1];
    const reuseUserMessage =
      forceReuseUserMessage ||
      (lastPrior?.role === 'user' && lastPrior.text.trim() === trimmed);

    const nextHistory = reuseUserMessage
      ? priorMessages
      : [
          ...priorMessages,
          {
            id: createMessageId(),
            role: 'user' as const,
            text: trimmed,
          },
        ];

    const payloadMessages = nextHistory
      .slice(-MAX_CLIENT_HISTORY_MESSAGES)
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    const assistantMsgId = createMessageId();

    if (!reuseUserMessage || inputValueRef.current.trim() === trimmed) {
      setInputValue('');
      inputValueRef.current = '';
    }

    setMessages([
      ...nextHistory,
      {
        id: assistantMsgId,
        role: 'model',
        text: '',
      },
    ]);
    setIsStreaming(true);

    const userController = new AbortController();
    abortControllerRef.current = userController;

    let accumulated = '';
    let lastFailure: RequestFailure | null = null;

    try {
      for (let attempt = 0; attempt <= MAX_AUTO_RETRIES; attempt += 1) {
        if (userController.signal.aborted) break;

        const attemptController = new AbortController();
        const onUserAbort = () => attemptController.abort();
        userController.signal.addEventListener('abort', onUserAbort, { once: true });

        let attemptTimedOut = false;
        let receivedFirstDelta = false;
        let firstTokenTimer: number | null = window.setTimeout(() => {
          attemptTimedOut = true;
          attemptController.abort();
        }, FIRST_TOKEN_TIMEOUT_MS);
        let idleTimer: number | null = null;

        const clearAttemptTimers = () => {
          if (firstTokenTimer !== null) {
            window.clearTimeout(firstTokenTimer);
            firstTokenTimer = null;
          }
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
            idleTimer = null;
          }
        };

        const resetIdleTimer = () => {
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
          }
          idleTimer = window.setTimeout(() => {
            attemptTimedOut = true;
            attemptController.abort();
          }, STREAM_IDLE_TIMEOUT_MS);
        };

        let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;

        try {
          const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              language,
              messages: payloadMessages,
            }),
            signal: attemptController.signal,
            cache: 'no-store',
          });

          const contentType = response.headers.get('Content-Type') ?? '';

          if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
            let errorText = copy.connectionError;
            let retryable = isRetryableHttpStatus(response.status);

            try {
              const data = (await response.json()) as {
                error?: string;
                retryable?: boolean;
              };
              if (typeof data?.error === 'string' && data.error.trim()) {
                errorText = data.error;
              }
              if (typeof data?.retryable === 'boolean') {
                retryable = data.retryable;
              }
            } catch {
              if (response.status === 429) {
                errorText = copy.rateLimitError;
                retryable = false;
              } else if (isRetryableHttpStatus(response.status)) {
                errorText = copy.busyError;
                retryable = true;
              }
            }

            if (response.status === 429 || response.status === 400 || response.status === 403 || response.status === 413 || response.status === 415) {
              retryable = false;
            }

            lastFailure = { message: errorText, retryable };
          } else {
            reader = response.body.getReader();
            const decoder = new TextDecoder();
            let sseBuffer = '';
            let streamError: RequestFailure | null = null;

            const processRawEvents = (rawEvents: string[]) => {
              for (const rawEvent of rawEvents) {
                if (!rawEvent.trim()) continue;
                const lines = rawEvent.split('\n');
                let eventType = 'message';
                const dataLines: string[] = [];

                for (const line of lines) {
                  if (line.startsWith('event:')) {
                    eventType = line.slice(6).trim();
                  } else if (line.startsWith('data:')) {
                    dataLines.push(line.slice(5).trim());
                  }
                }

                if (dataLines.length === 0) continue;
                const payloadStr = dataLines.join('\n');

                try {
                  const parsed = JSON.parse(payloadStr) as {
                    text?: string;
                    error?: string;
                    retryable?: boolean;
                  };
                  if (eventType === 'delta' && typeof parsed.text === 'string') {
                    if (!receivedFirstDelta && parsed.text.length > 0) {
                      receivedFirstDelta = true;
                      if (firstTokenTimer !== null) {
                        window.clearTimeout(firstTokenTimer);
                        firstTokenTimer = null;
                      }
                    }
                    accumulated += parsed.text;
                    setMessages((prev) =>
                      prev.map((m) =>
                        m.id === assistantMsgId ? { ...m, text: accumulated } : m,
                      ),
                    );
                  } else if (eventType === 'error' && typeof parsed.error === 'string') {
                    streamError = {
                      message: parsed.error,
                      retryable: parsed.retryable === true,
                    };
                  }
                } catch {
                  // Ignore malformed SSE chunk
                }
              }
            };

            resetIdleTimer();
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              resetIdleTimer();
              sseBuffer += decoder.decode(value, { stream: true });
              const rawEvents = sseBuffer.split('\n\n');
              sseBuffer = rawEvents.pop() ?? '';
              processRawEvents(rawEvents);
            }

            sseBuffer += decoder.decode();
            if (sseBuffer.trim()) {
              processRawEvents(sseBuffer.split('\n\n'));
            }

            if (streamError) {
              lastFailure = streamError;
            } else if (!accumulated.trim()) {
              lastFailure = { message: copy.emptyReplyError, retryable: true };
            } else {
              lastFailure = null;
              break;
            }
          }
        } catch (err) {
          if (userController.signal.aborted) {
            lastFailure = null;
            break;
          }

          const rawMessage = err instanceof Error ? err.message : '';
          const offlineNow = typeof navigator !== 'undefined' && !navigator.onLine;
          if (offlineNow) {
            setIsOnline(false);
            lastFailure = { message: copy.offlineMessage, retryable: false };
          } else {
            const isNetworkFailure =
              attemptTimedOut ||
              /failed to fetch|load failed|networkerror|network request failed/i.test(rawMessage);
            lastFailure = {
              message: isNetworkFailure ? copy.connectionError : rawMessage || copy.connectionError,
              retryable: isNetworkFailure,
            };
          }
        } finally {
          clearAttemptTimers();
          userController.signal.removeEventListener('abort', onUserAbort);
          if (reader) {
            void reader.cancel().catch(() => {});
          }
        }

        const canRetry =
          lastFailure?.retryable === true &&
          !accumulated &&
          !userController.signal.aborted &&
          attempt < MAX_AUTO_RETRIES &&
          (typeof navigator === 'undefined' || navigator.onLine);

        if (!canRetry) {
          break;
        }

        const completedWait = await sleepWithSignal(
          getRetryDelayMs(attempt),
          userController.signal,
        );
        if (!completedWait) {
          lastFailure = null;
          break;
        }
      }

      if (userController.signal.aborted) {
        setMessages((prev) =>
          prev.filter((m) => m.id !== assistantMsgId || m.text.trim().length > 0),
        );
        return;
      }

      if (lastFailure) {
        setMessages((prev) =>
          prev.filter((m) => m.id !== assistantMsgId || m.text.trim().length > 0),
        );
        setErrorMessage(lastFailure.message);
        setLastFailedPrompt(trimmed);
        if (!accumulated.trim() && inputValueRef.current.trim() === '') {
          setInputValue(trimmed);
          inputValueRef.current = trimmed;
        }
      }
    } finally {
      if (abortControllerRef.current === userController) {
        abortControllerRef.current = null;
      }
      inFlightRef.current = false;
      setIsStreaming(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(inputValue);
  };

  const handleTextareaKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(inputValue);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          id="portfolio-ai-chatbox"
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-ai-chat-title"
          initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="spatial-chat-panel fixed inset-x-3 bottom-3 z-50 flex h-[min(78dvh,560px)] flex-col overflow-hidden rounded-[22px] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[min(74dvh,580px)] sm:w-[420px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[#000000] px-4 py-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="spatial-orb-badge" aria-hidden="true">
                <span className="spatial-orb-badge-core" />
              </span>
              <h2
                id="portfolio-ai-chat-title"
                className="font-display text-sm font-semibold tracking-tight text-[var(--fg-primary)] truncate sm:text-base"
              >
                {copy.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="action-link action-subtle text-[13px] font-medium whitespace-nowrap"
                >
                  {copy.clearLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.setTimeout(() => {
                    launcherRef.current?.focus();
                  }, 20);
                }}
                aria-label={copy.closeLabel}
                className="action-icon -mr-1"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Conversation Feed */}
          <div
            className="flex-1 space-y-3.5 overflow-y-auto bg-[#000000] px-4 py-4 text-sm leading-relaxed sm:px-5"
            aria-live="polite"
          >
            {/* Static Welcome Bubble */}
            <div className="spatial-chat-bubble-assistant rounded-[14px] px-3.5 py-3 text-[13.5px] leading-relaxed text-[var(--fg-primary)] sm:text-sm">
              {copy.greeting}
            </div>

            {/* Starter Questions when conversation has not started */}
            {messages.length === 0 && (
              <div className="pt-1">
                <p className="font-mono text-[12px] tracking-[0.12em] text-[var(--fg-muted)] uppercase">
                  {copy.startersHeading}
                </p>
                <div className="mt-1.5 flex flex-col items-start gap-0.5">
                  {copy.starters.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="action-link action-subtle justify-start text-left text-[13px] font-medium"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message Thread */}
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              const isActiveAssistant =
                !isUser && isStreaming && idx === messages.length - 1;
              const isAwaitingFirstToken = isActiveAssistant && !msg.text;

              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`rounded-[14px] text-[13.5px] leading-relaxed transition-[padding,background-color] duration-200 ease-out sm:text-sm ${
                      isUser
                        ? 'max-w-[88%] bg-[var(--fg-primary)] px-3.5 py-2.5 text-[var(--bg-primary)]'
                        : isAwaitingFirstToken
                          ? 'spatial-chat-bubble-assistant flex min-h-[60px] min-w-[78px] items-center justify-center px-3 py-2 text-[var(--fg-primary)]'
                          : 'spatial-chat-bubble-assistant max-w-[88%] px-3.5 py-2.5 text-[var(--fg-primary)]'
                    }`}
                  >
                    {msg.text ? (
                      <div className={!isUser ? 'spatial-response-enter' : undefined}>
                        <FormattedMessageText text={msg.text} />
                      </div>
                    ) : isAwaitingFirstToken ? (
                      <SpatialOrbLoader
                        paused={!isOpen || !isPageVisible}
                        ariaLabel={copy.loadingAriaLabel}
                      />
                    ) : null}
                    {isActiveAssistant && msg.text && (
                      <span
                        aria-hidden="true"
                        className={`ml-1 inline-block h-3.5 w-[2px] rounded-full bg-[#B84700] align-middle ${
                          !reducedMotion && isOpen && isPageVisible ? 'animate-pulse' : ''
                        }`}
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {/* Offline Notice */}
            {!isOnline && !errorMessage && (
              <div
                role="status"
                className="spatial-chat-bubble-assistant rounded-[14px] border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--fg-muted)]"
              >
                {copy.offlineMessage}
              </div>
            )}

            {/* Error State */}
            {errorMessage && (
              <div
                role="alert"
                className="spatial-chat-bubble-assistant rounded-[14px] border border-[var(--border-strong)] px-3.5 py-3 text-xs leading-relaxed text-[var(--fg-primary)]"
              >
                <p>{errorMessage}</p>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedPrompt, true)}
                    disabled={!isOnline}
                    className="action-link action-primary mt-2 text-xs font-semibold disabled:opacity-50"
                  >
                    {copy.retryLabel}
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border-subtle)] bg-[#000000] px-4 py-3 sm:px-5"
          >
            <div className="flex items-end gap-3">
              <textarea
                ref={inputRef}
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleTextareaKeyDown}
                maxLength={600}
                placeholder={copy.placeholder}
                aria-label={copy.inputAria}
                disabled={isStreaming}
                className="min-h-[44px] max-h-28 w-full resize-none overflow-y-auto rounded-[14px] border border-[var(--border-subtle)] bg-[#000000] px-3.5 py-2.5 text-sm leading-snug text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:border-[var(--border-strong)] focus:outline-none disabled:opacity-60"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  className="action-link action-secondary text-xs tracking-[0.06em] uppercase whitespace-nowrap"
                >
                  {copy.stopLabel}
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
                >
                  {copy.sendLabel}
                </button>
              )}
            </div>

            <p className="mt-1.5 text-[12px] text-[var(--fg-muted)]">
              {copy.disclaimer}
            </p>
          </form>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
