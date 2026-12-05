import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Loader2, MessageCircle, SendHorizontal, Sparkles, X } from "lucide-react";
import { chatService } from "../../services/chat.service";
import { getErrorMessage } from "../../lib/api";
import { site } from "../../config/site";
import { cn } from "../../lib/cn";

// Hackathon mein sirf yeh teen cheezein task ke hisaab se badlo
const WELCOME = `Hi! I am the ${site.name} helper. Ask me anything about the products, your orders or how this app works.`;
const SUGGESTIONS = ["How many products are there?", "What is the cheapest product?", "How do I place an order?"];
const HIDE_ON = ["/login", "/signup", "/auth"]; // in pages par chat button nahi dikhega

const HISTORY_LIMIT = 10; // backend ko sirf akhri itne messages jate hain

export default function ChatWidget() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // { role, content }
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // Naya message aaye to neeche tak scroll
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (HIDE_ON.some((p) => pathname.startsWith(p))) return null;

  const send = async (text) => {
    const content = text.trim();
    if (!content || loading) return;

    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const reply = await chatService.send(next.slice(-HISTORY_LIMIT));
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch (err) {
      // Fail hua message history se hata kar input mein wapas daal do (retry ke liye, aur roles alternate rahen)
      setMessages(messages);
      setInput(content);
      setError(getErrorMessage(err, "The helper could not answer right now. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  // Enter = bhejo, Shift+Enter = nayi line
  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label={`${site.name} helper chat`}
          className="fixed inset-x-3 bottom-24 z-40 flex h-[min(34rem,calc(100vh-8rem))] flex-col overflow-hidden rounded-xl bg-white shadow-lift ring-1 ring-navy-900/10 sm:inset-x-auto sm:right-6 sm:w-96"
        >
          <header className="flex items-center justify-between gap-3 bg-gradient-to-br from-navy-800 to-navy-950 px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-brand-500 text-navy-950">
                <Sparkles className="size-[18px]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold leading-tight">{site.name} helper</p>
                <p className="text-xs text-navy-100/80">Ask about products and orders</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid size-8 place-items-center rounded-md hover:bg-white/10"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-mist-50 p-4" aria-live="polite">
            <Bubble role="assistant">{WELCOME}</Bubble>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-navy-800/20 bg-white px-3 py-1.5 text-left text-xs font-semibold text-navy-800 hover:bg-navy-100/60"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <Bubble key={i} role={m.role}>
                {m.content}
              </Bubble>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-muted" role="status">
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Thinking
              </div>
            )}

            {error && (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                {error}
              </p>
            )}
          </div>

          <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-mist-200 bg-white p-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              rows={1}
              maxLength={500}
              placeholder="Type your question"
              aria-label="Your question"
              className="max-h-28 min-h-11 flex-1 resize-none rounded-md border border-mist-300 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="grid size-11 shrink-0 place-items-center rounded-md bg-brand-500 text-navy-950 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <SendHorizontal className="size-5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        className="fixed bottom-6 right-4 z-40 grid size-14 place-items-center rounded-full bg-brand-500 text-navy-950 shadow-lift transition-colors hover:bg-brand-600 sm:right-6"
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <MessageCircle className="size-6" aria-hidden="true" />}
      </button>
    </>
  );
}

function Bubble({ role, children }) {
  const mine = role === "user";
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <p
        className={cn(
          "max-w-[85%] whitespace-pre-wrap break-words rounded-lg px-3.5 py-2.5 text-sm leading-relaxed",
          mine ? "rounded-br-sm bg-navy-800 text-white" : "rounded-bl-sm bg-white text-ink shadow-card"
        )}
      >
        {children}
      </p>
    </div>
  );
}
