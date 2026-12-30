"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { generateSmartAiReply } from "@/features/chat/aiResponseGenerator";
import {
  Messages1,
  Cpu,
  Code,
  Maximize4,
  Minus,
  CloseCircle,
  Card,
  ReceiptItem,
  Send2,
  TickCircle,
} from "iconsax-react";

interface WidgetMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  time: string;
}

export function ChatWidget() {
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showEmbedCode, setShowEmbedCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);

  const [messages, setMessages] = useState<WidgetMessage[]>([]);

  useEffect(() => {
    setMessages([
      {
        id: "w-msg-1",
        role: "assistant",
        text: isFa
          ? "سلام! 👋 من دستیار هوشمند ایرانی هستم. چطور می‌توانم در مورد خدمات، پرداخت آنلاین یا مدل‌های هوش مصنوعی کمکتان کنم؟"
          : "Hello! 👋 I am your AI assistant. How can I help you with models, queries, or plans today?",
        time: isFa ? "هم‌اکنون" : "Just now",
      },
    ]);
  }, [isFa]);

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
    <div className="chat-widget-root" dir={isFa ? "rtl" : "ltr"}>
      {/* 1. Floating Launcher Bubble Button */}
      {!isOpen && (
        <button
          type="button"
          className="widget-launcher-btn"
          onClick={() => setIsOpen(true)}
          aria-label={isFa ? "باز کردن ویجت پشتیبانی هوش مصنوعی" : "Open AI Support Widget"}
        >
          <div className="launcher-icon-wrap">
            <Messages1 size="26" color="#ffffff" variant="Bold" />
            {unreadCount > 0 && <span className="launcher-badge">{unreadCount}</span>}
          </div>
          <span className="launcher-label">{isFa ? "گفتگوی آنلاین با AI" : "AI Support Chat"}</span>
        </button>
      )}

      {/* 2. Floating Chat Window */}
      {isOpen && (
        <div className={`widget-window-card ${isMinimized ? "minimized" : ""}`}>
          {/* Header */}
          <div className="widget-header">
            <div className="widget-header-brand">
              <div className="widget-avatar">
                <Cpu size="20" color="#818cf8" variant="Bold" />
                <span className="widget-online-dot"></span>
              </div>
              <div className="widget-brand-titles">
                <span className="widget-title">{isFa ? "پشتیبان هوشمند پارسی" : "AI Assistant Support"}</span>
                <span className="widget-status">{isFa ? "آنلاین | مدل درنا ۳" : "Online | Dorna 3"}</span>
              </div>
            </div>

            <div className="widget-header-tools">
              <button
                type="button"
                className="widget-tool-btn"
                onClick={() => setShowEmbedCode(!showEmbedCode)}
                title={isFa ? "دریافت کد اسکریپت ویجت برای وب‌سایت شما" : "Get widget embed script"}
              >
                <Code size="16" variant="Linear" />
              </button>

              <Link
                href="/chat"
                className="widget-tool-btn"
                title={isFa ? "رفتن به صفحه کامل چت‌بات" : "Open full chat application"}
              >
                <Maximize4 size="16" variant="Linear" />
              </Link>

              <button
                type="button"
                className="widget-tool-btn"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? (isFa ? "بزرگ‌نمایی" : "Expand") : (isFa ? "کوچک‌کردن" : "Minimize")}
              >
                <Minus size="16" variant="Linear" />
              </button>

              <button
                type="button"
                className="widget-tool-btn close-btn"
                onClick={() => setIsOpen(false)}
                title={isFa ? "بستن پنجره" : "Close window"}
              >
                <CloseCircle size="18" variant="Linear" />
              </button>
            </div>
          </div>

          {/* Embed Code Modal / Banner */}
          {showEmbedCode && (
            <div className="widget-embed-box">
              <div className="embed-box-header">
                <span>{isFa ? "کد اسکریپت ویجت برای وب‌سایت شما:" : "Widget embed code for your site:"}</span>
                <button
                  type="button"
                  className="embed-close-btn"
                  onClick={() => setShowEmbedCode(false)}
                >
                  <CloseCircle size="16" variant="Linear" />
                </button>
              </div>
              <pre className="embed-code-block font-mono-dir">
{`<!-- Iranian AI Chatbot Widget -->
<script src="https://cdn.chatai.ir/widget/v2/embed.js" data-model="dorna-3" async></script>`}
              </pre>
              <button
                type="button"
                className="embed-copy-btn"
                onClick={handleCopyEmbed}
              >
                {copied ? (isFa ? "کد کپی شد! ✓" : "Copied! ✓") : (isFa ? "کپی اسکریپت ویجت" : "Copy Widget Script")}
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
                  onClick={() => handleSend(isFa ? "نحوه اتصال به درگاه پرداخت زرین‌پال چطوره؟" : "How does ZarinPal gateway integration work?")}
                >
                  <Card size="14" variant="Bulk" />
                  <span>{isFa ? "درگاه پرداخت" : "Payment Gateway"}</span>
                </button>
                <button
                  type="button"
                  className="quick-chip"
                  onClick={() => handleSend(isFa ? "مدل درنا چه تفاوتی با بقیه داره؟" : "What is special about the Dorna 3 model?")}
                >
                  <Cpu size="14" variant="Bulk" />
                  <span>{isFa ? "مدل درنا" : "Dorna 3 Model"}</span>
                </button>
                <button
                  type="button"
                  className="quick-chip"
                  onClick={() => handleSend(isFa ? "تعرفه پلن‌های اشتراک چقدره؟" : "What are the subscription plans & prices?")}
                >
                  <ReceiptItem size="14" variant="Bulk" />
                  <span>{isFa ? "تعرفه پلن‌ها" : "Subscription Plans"}</span>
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
                  placeholder={isFa ? "پیام خود را بنویسید..." : "Type your message..."}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="widget-input-field"
                />
                <button
                  type="submit"
                  className="widget-send-btn"
                  disabled={!inputVal.trim() || isTyping}
                  aria-label={isFa ? "ارسال پیام" : "Send message"}
                >
                  <Send2 size="18" color="#ffffff" variant="Bold" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}
