import { useEffect, useRef, useState } from 'react';
import { Bot, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';
import type { GameEntry, SiteLanguage } from '../types/game';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AnthonyAIChatProps {
  t: SiteTranslations;
  language: SiteLanguage;
  activeGame: GameEntry | null;
  isPlayingView: boolean;
  canPlayPremium: boolean;
}

export function AnthonyAIChat({
  t,
  language,
  activeGame,
  isPlayingView,
  canPlayPremium,
}: AnthonyAIChatProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  async function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `${Date.now()}-u`,
      role: 'user',
      text,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/anthony-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          language,
          premiumUnlocked: canPlayPremium,
          activeGame:
            isPlayingView && activeGame
              ? {
                  title: activeGame.title,
                  category: activeGame.category,
                  controls: activeGame.controls,
                }
              : null,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        throw new Error(data.error || t.anthonyAi.errorFallback);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-a`,
          role: 'assistant',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.anthonyAi.errorFallback;
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleReset() {
    setMessages([]);
    setError('');
    inputRef.current?.focus();
  }

  const quickPrompts = [
    isPlayingView && activeGame
      ? t.anthonyAi.promptGameHelp(activeGame.title)
      : t.anthonyAi.promptRecommend,
    t.anthonyAi.promptControls,
    t.anthonyAi.promptPremium,
  ];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label={t.anthonyAi.title}
          className="glass-modal w-[calc(100vw-2rem)] sm:w-[390px] h-[500px] max-h-[calc(100dvh-5.5rem)] rounded-2xl border flex flex-col overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--surface-shadow)',
            color: 'var(--text-primary)',
          }}
        >
          {/* Header */}
          <div
            className="px-4 py-3 border-b flex items-center justify-between gap-3 shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-tight truncate">
                  {t.anthonyAi.title}
                </h2>
                <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                  {t.anthonyAi.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  title={t.anthonyAi.clearBtn}
                  aria-label={t.anthonyAi.clearBtn}
                  className="p-1.5 rounded-lg transition-colors cursor-pointer hover:opacity-80"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.anthonyAi.closeAria}
                className="p-1.5 rounded-lg transition-colors cursor-pointer hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.length === 0 ? (
              <div className="flex flex-col gap-3 my-auto">
                <div
                  className="p-3.5 rounded-xl border text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <p className="font-bold mb-1" style={{ color: 'var(--accent-text)' }}>
                    {t.anthonyAi.welcomeTitle}
                  </p>
                  <p>{t.anthonyAi.welcomeDesc}</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="glass-control text-left px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer hover:opacity-90"
                      style={{
                        backgroundColor: 'var(--bg-surface-alt)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className="max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap break-words border"
                      style={{
                        backgroundColor: isUser ? 'var(--accent)' : 'var(--bg-surface-alt)',
                        color: isUser ? 'var(--accent-ink)' : 'var(--text-primary)',
                        borderColor: isUser ? 'var(--accent)' : 'var(--border-subtle)',
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })
            )}

            {loading && (
              <div className="flex justify-start">
                <div
                  className="rounded-xl px-3.5 py-2.5 text-xs border"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  {t.anthonyAi.thinking}
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl px-3.5 py-2.5 text-xs border border-rose-500/40 bg-rose-950/30 text-rose-300"
              >
                {error}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t flex items-center gap-2 shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.anthonyAi.placeholder}
              aria-label={t.anthonyAi.placeholder}
              disabled={loading}
              className="flex-1 min-w-0 px-3 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2"
              style={{
                backgroundColor: 'var(--bg-input)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.anthonyAi.sendAria}
              className="p-2 rounded-xl transition-opacity disabled:opacity-45 cursor-pointer shrink-0"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-transform hover:scale-[1.02] cursor-pointer"
        style={{
          backgroundColor: 'var(--accent)',
          borderColor: 'var(--border-strong)',
          color: 'var(--accent-ink)',
          boxShadow: 'var(--surface-shadow)',
        }}
      >
        <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t.anthonyAi.launcherBtn}</span>
      </button>
    </div>
  );
}
