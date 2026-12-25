import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { answerPsBotQuestion, getPsBotOpening } from "@/lib/ps-bot";

type Message = {
  id: number;
  role: "bot" | "visitor";
  text: string;
};

const suggestedQuestions = [
  "What projects has Prakhar worked on?",
  "What are his backend skills?",
  "What has he achieved?",
];

export function PSBot() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "bot", text: getPsBotOpening() },
  ]);
  const nextId = useRef(1);
  const messageEnd = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) messageEnd.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcher.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const sendQuestion = (question: string) => {
    const text = question.trim();
    if (!text) return;

    const visitorId = nextId.current++;
    const botId = nextId.current++;
    setMessages((current) => [
      ...current,
      { id: visitorId, role: "visitor", text },
      { id: botId, role: "bot", text: answerPsBotQuestion(text) },
    ]);
    setDraft("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendQuestion(draft);
  };

  return (
    <aside className="psbot" aria-label="PS Bot portfolio assistant">
      {open ? (
        <section id="psbot-panel" className="psbot-panel" aria-label="Chat with PS Bot">
          <header className="psbot-header">
            <span className="psbot-avatar" aria-hidden="true">
              PS<span>.</span>
            </span>
            <span className="psbot-heading">
              <strong>PS Bot</strong>
              <span>Prakhar’s portfolio assistant</span>
            </span>
            <button
              type="button"
              className="psbot-close"
              aria-label="Close PS Bot"
              onClick={() => {
                setOpen(false);
                launcher.current?.focus();
              }}
            >
              <X size={18} />
            </button>
          </header>

          <div className="psbot-messages" role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((message) => (
              <div className={`psbot-message psbot-message-${message.role}`} key={message.id}>
                {message.role === "bot" ? (
                  <span className="psbot-message-label">PS Bot</span>
                ) : null}
                <p>{message.text}</p>
              </div>
            ))}
            {messages.length === 1 ? (
              <div className="psbot-suggestions" aria-label="Suggested questions">
                <span>Try asking</span>
                {suggestedQuestions.map((question) => (
                  <button key={question} type="button" onClick={() => sendQuestion(question)}>
                    {question}
                  </button>
                ))}
              </div>
            ) : null}
            <div ref={messageEnd} />
          </div>

          <form className="psbot-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="psbot-question">
              Ask PS Bot about Prakhar
            </label>
            <input
              id="psbot-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about Prakhar…"
              maxLength={300}
              autoComplete="off"
            />
            <button type="submit" aria-label="Send question" disabled={!draft.trim()}>
              <Send size={16} />
            </button>
          </form>
          <p className="psbot-footnote">
            <Sparkles size={12} /> Answers use the published portfolio notes
          </p>
        </section>
      ) : null}

      <button
        ref={launcher}
        type="button"
        className="psbot-launcher"
        aria-expanded={open}
        aria-controls={open ? "psbot-panel" : undefined}
        aria-label={open ? "Close PS Bot" : "Chat with PS Bot"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        <span>{open ? "Close" : "Ask PS Bot"}</span>
      </button>
    </aside>
  );
}
