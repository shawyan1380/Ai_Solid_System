"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { generateSmartAiReply } from "@/features/chat/aiResponseGenerator";

interface WidgetMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  time: string;
}

export function ChatWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showEmbedCode, setShowEmbedCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);

  const [messages, setMessages] = useState<WidgetMessage[]>([
    {
      id: "w-msg-1",
      role: "assistant",
      text: "سلام! 👋 من دستیار هوشمند ایرانی هستم. چطور می‌توانم در مورد خدمات، پرداخت آنلاین یا مدل‌های هوش مصنوعی کمکتان کنم؟",
      time: "هم‌اکنون",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, messages, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputVal).trim();
    if (!text || isTyping) return;

    const userMsg: WidgetMessage = {
      id: "usr-" + Date.now(),
      role: "user",
      text,
      time: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    let reply = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          model: "درنا ۳ (Dorna 3)",
          history: messages.slice(-4).map((m) => ({ role: m.role, content: m.text })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        reply = data.reply;
      }
    } catch (e) {
      console.warn("Widget API error, falling back:", e);
    }

    if (!reply) {
      reply = generateSmartAiReply(text, "fa", "درنا (Dorna 3)");
    }

    const botMsg: WidgetMessage = {
      id: "bot-" + Date.now(),
      role: "assistant",
      text: reply,
      time: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);
  };

  const handleCopyEmbed = () => {
    const embedScript = `<!-- Iranian AI Chatbot Widget -->
<script 
  src="https://cdn.chatai.ir/widget/v2/embed.js" 
  data-model="dorna-3" 
  data-theme="dark" 
  data-position="bottom-left"
  async>
</script>`;
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(embedScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (
    pathname?.startsWith("/chat") ||
    pathname?.startsWith("/login") ||
    pathname?.startsWith("/register") ||
    pathname?.startsWith("/forgot-password") ||
    pathname?.startsWith("/admin")
  ) {
    return null;
  }

  return (
    <div className="chat-widget-root" dir="rtl">
      {/* 1. Floating Launcher Bubble Button */}
      {!isOpen && (
        <button
          type="button"
          className="widget-launcher-btn"
          onClick={() => setIsOpen(true)}
          aria-label="باز کردن ویجت پشتیبانی هوش مصنوعی"
        >
          <div className="launcher-icon-wrap">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            {unreadCount > 0 && <span className="launcher-badge">{unreadCount}</span>}
          </div>
          <span className="launcher-label">گفتگوی آنلاین با AI</span>
        </button>
      )}

      {/* 2. Floating Chat Window */}
      {isOpen && (
        <div className={`widget-window-card ${isMinimized ? "minimized" : ""}`}>
          {/* Header */}
          <div className="widget-header">
            <div className="widget-header-brand">
              <div className="widget-avatar">
                <span>🤖</span>
                <span className="widget-online-dot"></span>
              </div>
              <div className="widget-brand-titles">
                <span className="widget-title">پشتیبان هوشمند پارسی</span>
                <span className="widget-status">آنلاین | مدل درنا ۳</span>
              </div>
            </div>

            <div className="widget-header-tools">
              <button
                type="button"
                className="widget-tool-btn"
                onClick={() => setShowEmbedCode(!showEmbedCode)}
                title="دریافت کد اسکریپت ویجت برای وب‌سایت شما"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </button>

              <Link
                href="/chat"
                className="widget-tool-btn"
                title="رفتن به صفحه کامل چت‌بات"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              </Link>

              <button
                type="button"
                className="widget-tool-btn"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? "بزرگ‌نمایی" : "کوچک‌کردن"}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>

              <button
                type="button"
                className="widget-tool-btn close-btn"
                onClick={() => setIsOpen(false)}
                title="بستن پنجره"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Embed Code Modal / Banner */}
          {showEmbedCode && (
            <div className="widget-embed-box">
              <div className="embed-box-header">
                <span>کد اسکریپت ویجت برای وب‌سایت شما:</span>
                <button
                  type="button"
                  className="embed-close-btn"
                  onClick={() => setShowEmbedCode(false)}
                >
                  ✕
                </button>
              </div>
              <pre className="embed-code-block font-mono-dir">
{`<!-- قرار دادن در انتهای تگ body سایت -->
<script src="https://cdn.chatai.ir/widget/v2/embed.js" data-model="dorna-3" async></script>`}
              </pre>
              <button
                type="button"
                className="embed-copy-btn"
                onClick={handleCopyEmbed}
              >
                {copied ? "کد کپی شد! ✓" : "کپی اسکریپت ویجت"}
              </button>
            </div>
          )}

          {!isMinimized && (
            <>
              {/* Message History */}
              <div className="widget-messages-area">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`widget-bubble-wrap ${
                      msg.role === "user" ? "user-wrap" : "bot-wrap"
                    }`}
                  >
                    <div
                      className={`widget-bubble ${
                        msg.role === "user" ? "widget-bubble-user" : "widget-bubble-bot"
                      }`}
                    >
                      <div className="widget-msg-text">{msg.text}</div>
                      <span className="widget-msg-time">{msg.time}</span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="widget-bubble-wrap bot-wrap">
                    <div className="widget-bubble widget-bubble-bot typing-bubble">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompt Pills */}
              <div className="widget-quick-prompts">
                <button
                  type="button"
                  className="quick-chip"
                  onClick={() => handleSend("نحوه اتصال به درگاه پرداخت زرین‌پال چطوره؟")}
                >
                  درگاه پرداخت 💳
                </button>
                <button
                  type="button"
                  className="quick-chip"
                  onClick={() => handleSend("مدل درنا چه تفاوتی با بقیه داره؟")}
                >
                  مدل درنا 🤖
                </button>
                <button
                  type="button"
                  className="quick-chip"
                  onClick={() => handleSend("تعرفه پلن‌های اشتراک چقدره؟")}
                >
                  تعرفه پلن‌ها 📋
                </button>
              </div>

              {/* Input Form */}
              <form
                className="widget-input-bar"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
              >
                <input
                  type="text"
                  placeholder="پیام خود را بنویسید..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="widget-input-field"
                />
                <button
                  type="submit"
                  className="widget-send-btn"
                  disabled={!inputVal.trim() || isTyping}
                  aria-label="ارسال پیام"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}
