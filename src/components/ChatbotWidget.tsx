"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { buildWhatsAppEnquiryUrl, siteInfo } from "@/data/siteData";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const STARTER_PROMPTS = [
  "8Hr / 80Km Hyderabad cab rate?",
  "RGIA Airport to Yadagirigutta fare",
  "Hyderabad to Basara / Ramappa cab?",
  "Telangana temple tour packages",
];

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: `Namaste! Ask me about Hyderabad local 4Hr/8Hr/12Hr cabs, RGIA airport pickups, outstation fares (Basara, Srisailam, Tirupati, Ramappa), Innova Crysta / Tempo Travellers, or Telangana temple tour packages.`,
};

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    INITIAL_ASSISTANT_MESSAGE,
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastUserQuery, setLastUserQuery] = useState("");

  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(1);

  const createMsgId = (prefix: string) => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    return `${prefix}-${id}`;
  };

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: createMsgId("user"),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setLastUserQuery(trimmed);
    setInput("");
    setIsLoading(true);

    try {
      const apiHistory = nextMessages
        .filter((msg) => msg.id !== "welcome")
        .slice(-10)
        .map(({ role, content }) => ({ role, content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiHistory }),
      });

      const data = (await res.json()) as {
        reply?: string;
        error?: string;
      };

      const replyText =
        data.reply ||
        data.error ||
        `Please call ${siteInfo.phoneDisplay} or tap WhatsApp below for immediate cab availability and pricing.`;

      setMessages((prev) => [
        ...prev,
        {
          id: createMsgId("assistant"),
          role: "assistant",
          content: replyText,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: createMsgId("assistant-err"),
          role: "assistant",
          content: `Network issue while reaching the assistant. Call ${siteInfo.phoneDisplay} or message us on WhatsApp 24/7 for an instant fare quote.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setLastUserQuery("");
    setInput("");
    inputRef.current?.focus();
  };

  const whatsappContextUrl = buildWhatsAppEnquiryUrl(
    lastUserQuery
      ? `Hello Yadadri Tours & Travels, please share exact quote & availability for: ${lastUserQuery}`
      : "Hello Yadadri Tours & Travels, I would like cab booking details."
  );

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={
          isOpen ? "Close Yadadri Cab AI Assistant" : "Open Yadadri Cab AI Assistant"
        }
        aria-expanded={isOpen}
        title="Ask Yadadri Cab AI"
        className="btn-spring group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/55 bg-navy text-gold shadow-lg transition-transform hover:scale-110 sm:h-12 sm:w-12"
      >
        <span
          aria-hidden="true"
          className="animate-beacon-ring pointer-events-none absolute inset-0 rounded-full bg-gold/40"
          style={{ animationDelay: "0.55s" }}
        />
        <Bot aria-hidden="true" className="relative h-5 w-5 sm:h-6 sm:w-6" />
        <span className="pointer-events-none absolute right-full mr-2.5 hidden whitespace-nowrap rounded-full border border-gold/30 bg-navy px-2.5 py-1 text-[11px] font-semibold text-gold opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:inline-block">
          Cab AI Help
        </span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Yadadri Cab AI Assistant"
          className="fixed left-3 right-3 z-50 flex flex-col overflow-hidden rounded-3xl border border-primary/30 bg-card text-card-foreground shadow-2xl sm:left-auto sm:right-5 sm:w-[385px]"
          style={{
            bottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))",
            maxHeight: "min(540px, calc(100dvh - 1.5rem))",
          }}
        >
          {/* Header */}
          <div className="bg-gradient-navy flex items-center justify-between gap-3 px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-gold">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold leading-tight text-white">
                  Yadadri Cab Assistant
                </p>
                <p className="truncate text-[11px] text-gold/90">
                  24/7 Fares, Routes &amp; Temple Tours
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset chat"
                title="Reset conversation"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  launcherRef.current?.focus();
                }}
                aria-label="Close chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-background/60 px-4 py-3.5 text-sm"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs ${
                      isUser
                        ? "rounded-br-sm bg-navy text-white"
                        : "rounded-bl-sm border border-border bg-card text-foreground"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {messages.length === 1 && !isLoading && (
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Quick Questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="rounded-full border border-primary/35 bg-card px-3 py-1.5 text-left text-xs font-medium text-navy transition hover:border-primary hover:bg-primary/10"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-card px-3.5 py-2.5 text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" />
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold"
                    style={{ animationDelay: "120ms" }}
                  />
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold"
                    style={{ animationDelay: "240ms" }}
                  />
                </div>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Direct Booking Strip + Input Composer */}
          <div className="border-t border-border bg-card p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <a
                href={whatsappContextUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-whatsapp px-3 py-1.5 text-xs font-bold text-white transition hover:brightness-110"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Book on WhatsApp</span>
              </a>
              <a
                href={siteInfo.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/60 bg-gold/20 px-3 py-1.5 text-xs font-bold text-navy transition hover:bg-gold"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Desk</span>
              </a>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                maxLength={500}
                disabled={isLoading}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask pickup, drop, cab or fare..."
                className="min-w-0 flex-1 rounded-full border border-input bg-background px-3.5 py-2 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/25 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-gold transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
