import { Fragment, useEffect, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useConsent } from '../context/ConsentContext';
import { Language, useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

interface LocalizedChatCopy {
  launcherLabel: string;
  launcherAria: string;
  title: string;
  greeting: string;
  clearLabel: string;
  closeLabel: string;
  sendLabel: string;
  stopLabel: string;
  retryLabel: string;
  placeholder: string;
  inputAria: string;
  thinkingLabel: string;
  startersHeading: string;
  starters: string[];
  disclaimer: string;
}

const CHAT_COPY: Record<Language, LocalizedChatCopy> = {
  en: {
    launcherLabel: 'Ask AI',
    launcherAria: 'Open AI portfolio assistant',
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
    thinkingLabel: 'Thinking...',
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
    launcherLabel: 'Uliza AI',
    launcherAria: 'Fungua msaidizi wa AI wa wasifu',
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
    thinkingLabel: 'Anafikiria...',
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
    launcherLabel: 'Demander à l’IA',
    launcherAria: 'Ouvrir l’assistant IA du portfolio',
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
    thinkingLabel: 'Réflexion...',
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
    launcherLabel: 'Preguntar a la IA',
    launcherAria: 'Abrir asistente de IA del portafolio',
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
    thinkingLabel: 'Pensando...',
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
          className="text-[#E5D5FA] underline decoration-[#8063B5]/70 underline-offset-4 hover:text-white break-words"
        >
          {label}
        </a>,
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`b-${match.index}`} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      parts.push(
        <em key={`i-${match.index}`} className="italic text-[#D9D9E0]/90">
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
            className="text-[#E5D5FA] underline decoration-[#8063B5]/70 underline-offset-4 hover:text-white break-all"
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
            className="text-[#E5D5FA] underline decoration-[#8063B5]/70 underline-offset-4 hover:text-white break-all"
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
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B79CED]"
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

export function PortfolioChatWidget() {
  const { language } = useLanguage();
  const { bannerVisible, preferencesOpen } = useConsent();
  const reducedMotion = usePrefersReducedMotion();
  const copy = CHAT_COPY[language];

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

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
        setIsOpen(false);
        window.setTimeout(() => {
          launcherRef.current?.focus();
        }, 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const stopStreaming = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
  };

  const handleClearChat = () => {
    stopStreaming();
    setMessages([]);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    inputRef.current?.focus();
  };

  const sendMessage = async (rawText: string, reuseUserMessage = false) => {
    const trimmed = rawText.trim().slice(0, 600);
    if (!trimmed || isStreaming) return;

    setErrorMessage(null);
    setLastFailedPrompt(null);

    const priorMessages = messages.filter((msg) => !msg.isError && msg.text.trim().length > 0);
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

    const assistantMsgId = createMessageId();

    if (!reuseUserMessage) {
      setInputValue('');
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

    const controller = new AbortController();
    abortControllerRef.current = controller;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 25_000);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language,
          messages: nextHistory.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('Content-Type') ?? '';

      if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
        let errorText = 'Unable to reach the AI assistant right now.';
        try {
          const data = (await response.json()) as { error?: string };
          if (data?.error) {
            errorText = data.error;
          }
        } catch {
          if (response.status === 429) {
            errorText = 'Too many requests in a short window. Please wait a moment and try again.';
          } else if (response.status === 503 || response.status === 502 || response.status === 504) {
            errorText = 'The AI service is temporarily busy. Please try again in a moment.';
          }
        }
        throw new Error(errorText);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = '';
      let accumulated = '';
      let streamError: string | null = null;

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
            const parsed = JSON.parse(payloadStr) as { text?: string; error?: string };
            if (eventType === 'delta' && typeof parsed.text === 'string') {
              accumulated += parsed.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId ? { ...m, text: accumulated } : m,
                ),
              );
            } else if (eventType === 'error' && typeof parsed.error === 'string') {
              streamError = parsed.error;
            }
          } catch {
            // Ignore malformed SSE chunk
          }
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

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
        throw new Error(streamError);
      }

      if (!accumulated.trim()) {
        throw new Error('The AI assistant did not return a reply. Please try again.');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError' && !timedOut) {
        setMessages((prev) =>
          prev.filter((m) => m.id !== assistantMsgId || m.text.trim().length > 0),
        );
        return;
      }

      const rawMessage = err instanceof Error ? err.message : '';
      const isNetworkFailure =
        timedOut ||
        /failed to fetch|load failed|networkerror|network request failed/i.test(rawMessage);

      const msg = isNetworkFailure
        ? 'Could not connect to the AI service right now. Please try again in a moment.'
        : rawMessage || 'Unable to connect to the AI assistant right now.';

      setMessages((prev) =>
        prev.filter((m) => m.id !== assistantMsgId || m.text.trim().length > 0),
      );
      setErrorMessage(msg);
      setLastFailedPrompt(trimmed);
    } finally {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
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

  const launcherOffsetClass =
    bannerVisible && !preferencesOpen
      ? 'bottom-44 sm:bottom-28 lg:bottom-24'
      : 'bottom-4 sm:bottom-6';

  return (
    <>
      {!isOpen && !preferencesOpen && (
        <div className={`fixed right-3 z-40 transition-[bottom] duration-300 sm:right-6 ${launcherOffsetClass}`}>
          <div className="spatial-glass-elevated spatial-glass-blur rounded-2xl px-4 py-0.5 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9)]">
            <button
              ref={launcherRef}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={copy.launcherAria}
              aria-expanded={isOpen}
              aria-controls="portfolio-ai-chatbox"
              className="action-link action-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B79CED]" aria-hidden="true" />
              <span>{copy.launcherLabel}</span>
            </button>
          </div>
        </div>
      )}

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
            className="spatial-glass-elevated fixed inset-x-3 bottom-3 z-50 flex h-[min(78dvh,560px)] flex-col overflow-hidden rounded-3xl border border-white/18 bg-[#0E0D15]/96 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[min(74dvh,580px)] sm:w-[420px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B79CED]" aria-hidden="true" />
                <h2
                  id="portfolio-ai-chat-title"
                  className="font-display text-sm font-semibold tracking-tight text-white truncate sm:text-base"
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
                    setIsOpen(false);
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
              className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 text-sm leading-relaxed sm:px-5"
              aria-live="polite"
            >
              {/* Static Welcome Bubble */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] px-3.5 py-3 text-[13.5px] leading-relaxed text-[#D9D9E0]/92 sm:text-sm">
                {copy.greeting}
              </div>

              {/* Starter Questions when conversation has not started */}
              {messages.length === 0 && (
                <div className="pt-1">
                  <p className="font-mono text-[13px] tracking-[0.1em] text-[#B79CED] uppercase">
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

                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed sm:text-sm ${
                        isUser
                          ? 'border border-[#C81D4E]/35 bg-[#4A071F]/55 text-white'
                          : 'border border-white/12 bg-white/[0.035] text-[#D9D9E0]/95'
                      }`}
                    >
                      {msg.text ? (
                        <FormattedMessageText text={msg.text} />
                      ) : isActiveAssistant ? (
                        <span className="font-mono text-xs text-[#B79CED]">
                          {copy.thinkingLabel}
                        </span>
                      ) : null}
                      {isActiveAssistant && msg.text && (
                        <span
                          aria-hidden="true"
                          className="ml-1 inline-block h-3.5 w-1.5 align-middle bg-[#B79CED] animate-pulse"
                        />
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Error State */}
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#C81D4E]/45 bg-[#290813]/70 px-3.5 py-3 text-xs leading-relaxed text-[#F4B6C7]"
                >
                  <p>{errorMessage}</p>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(lastFailedPrompt, true)}
                      className="action-link action-primary mt-1 text-xs font-semibold"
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
              className="border-t border-white/10 bg-[#0D0D13]/90 px-4 py-3 sm:px-5"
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
                  className="min-h-[44px] max-h-28 w-full resize-none overflow-y-auto rounded-xl border border-white/14 bg-white/[0.04] px-3 py-2.5 text-sm leading-snug text-white placeholder:text-[#D9D9E0]/50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:border-[#B79CED]/70 focus:outline-none disabled:opacity-60"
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

              <p className="mt-1.5 text-[13px] text-[#D9D9E0]/60">
                {copy.disclaimer}
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
