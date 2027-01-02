"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SAMPLES = ["What has he built with RAG?", "What are his main skills?", "Is he open to work?"];
const HELLO = "Hi! Ask me about Wakib's projects, skills or experience.";

// Makes web addresses in an answer clickable.
function withLinks(text: string) {
  return text.split(/(https:\/\/[^\s)\]]+[^\s)\].,;:!?])/g).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-teal-300 underline break-all">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) box.current?.focus();
  }, [open]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy]);

  async function ask(question: string) {
    const content = question.trim();
    if (!content || busy) return;
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    let text = "Something went wrong. Please check your connection and try again.";
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-6) }),
      });
      text = (await response.json()).reply || text;
    } catch {
      // keep the default message
    }
    setMessages([...next, { role: "assistant", content: text }]);
    setBusy(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    ask(input);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label="Ask about Wakib"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="mb-3 flex h-[min(32rem,70dvh)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900 shadow-2xl shadow-black/60"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <h2 className="text-sm font-semibold text-white">Ask about Wakib</h2>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm leading-relaxed" aria-live="polite">
            <p className="max-w-[85%] rounded-2xl bg-white/5 px-3 py-2 text-gray-200">{HELLO}</p>
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {SAMPLES.map((sample) => (
                  <button
                    key={sample}
                    onClick={() => ask(sample)}
                    className="rounded-full border border-teal-500/30 px-3 py-1.5 text-xs text-teal-300 hover:bg-teal-500/10"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 ${
                  m.role === "user" ? "ml-auto bg-teal-600 text-white" : "bg-white/5 text-gray-200"
                }`}
              >
                {withLinks(m.content)}
              </p>
            ))}
            {busy && <p className="text-gray-500">Thinking…</p>}
            <div ref={end} />
          </div>

          <form onSubmit={submit} className="flex gap-2 border-t border-white/10 p-3">
            <input
              ref={box}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              aria-label="Your question"
              placeholder="Type your question"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-gray-950 px-3 py-2 text-base text-white outline-none focus:border-teal-500 sm:text-sm"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="rounded-xl bg-teal-600 px-3 text-white hover:bg-teal-500 disabled:opacity-40"
            >
              <Send size={16} />
            </button>
          </form>
          <p className="px-3 pb-2 text-[11px] text-gray-500">
            AI answers can be wrong. Questions go to an AI service, so don&apos;t share private details.
          </p>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat" : "Ask about Wakib"}
        aria-expanded={open}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-900/40 transition-transform hover:scale-105 hover:bg-teal-500"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
