"use client";

import { useState } from "react";
import { ChatMessage } from "@/types/chat";
import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import {
  Copy,
  TickCircle,
  VolumeHigh,
  Pause,
  Like1,
  Dislike,
  Refresh2,
  User,
  CpuCharge,
  Global,
  SearchZoomIn,
  CloseCircle,
  DocumentDownload,
} from "iconsax-react";


interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");
  const [copied, setCopied] = useState(false);
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const likeMessage = useChatStore((state) => state.likeMessage);
  const simulateAssistantReply = useChatStore((state) => state.simulateAssistantReply);
  const isTyping = useChatStore((state) => state.isTyping);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const isUser = message.role === "user" || message.author === "You" || message.author === "کاربر";

  const handleToggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert(isFa ? "قابلیت پخش صدا در مرورگر شما پشتیبانی نمی‌شود." : "Text-to-Speech is not supported in your browser.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Clean markdown before speaking
    const cleanText = message.text
      .replace(/```[\s\S]*?```/g, isFa ? "کد برنامه‌نویسی" : "Code snippet")
      .replace(/[*#>`_-]/g, "")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = isFa ? "fa-IR" : "en-US";
    utterance.rate = 0.95;

    // Check available voices for Persian or Arabic/English
    const voices = window.speechSynthesis.getVoices();
    const faVoice = voices.find((v) => v.lang.includes("fa") || v.lang.includes("ar"));
    if (faVoice) {
      utterance.voice = faVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel(); // cancel any previous utterance
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleCopyCode = async (code: string, index: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCodeIndex(index);
      setTimeout(() => setCopiedCodeIndex(null), 2000);
    } catch {
      // fallback
    }
  };

  const handleRegenerate = () => {
    if (isTyping) return;
    simulateAssistantReply(message.text, i18n.language || "fa");
  };

  // Render markdown-like elements (code blocks, bold, lists, blockquotes)
  const renderFormattedText = (rawText: string) => {
    const parts = rawText.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
      if (part.startsWith("```") && part.endsWith("```")) {
        const lines = part.slice(3, -3).trim().split("\n");
        const firstLine = lines[0].trim();
        const hasLang = !firstLine.includes(" ") && firstLine.length > 0;
        const language = hasLang ? firstLine : "code";
        const codeContent = hasLang ? lines.slice(1).join("\n") : lines.join("\n");

        return (
          <div key={index} className="code-block-container" dir="ltr">
            <div className="code-block-header">
              <span className="code-lang-tag">{language}</span>
              <button
                type="button"
                className="code-copy-btn"
                onClick={() => handleCopyCode(codeContent, index)}
              >
                {copiedCodeIndex === index ? (
                  <>
                    <TickCircle size="14" color="#10b981" variant="Bold" />
                    <span>{t("common:copied")}</span>
                  </>
                ) : (
                  <>
                    <Copy size="14" color="currentColor" variant="Linear" />
                    <span>{t("common:copy")}</span>
                  </>
                )}
              </button>
            </div>
            <pre className="code-content">
              <code>{codeContent}</code>
            </pre>
          </div>
        );
      }

      // Format standard text: lines, bullet points, headers, bold
      const lines = part.split("\n");
      return (
        <div key={index} className="text-paragraphs">
          {lines.map((line, lIdx) => {
            if (line.trim().startsWith("### ")) {
              return (
                <h4 key={lIdx} className="message-subheading">
                  {line.replace("### ", "")}
                </h4>
              );
            }
            if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
              return (
                <li key={lIdx} className="message-list-item">
                  {formatInlineText(line.trim().slice(2))}
                </li>
              );
            }
            if (line.trim().startsWith("> ")) {
              return (
                <blockquote key={lIdx} className="message-quote">
                  {formatInlineText(line.trim().slice(2))}
                </blockquote>
              );
            }
            if (!line.trim()) {
              return <div key={lIdx} className="paragraph-spacer" />;
            }
            return (
              <p key={lIdx} className="message-paragraph">
                {formatInlineText(line)}
              </p>
            );
          })}
        </div>
      );
    });
  };

  // Helper for inline **bold** and `code`
  const formatInlineText = (text: string) => {
    const tokens = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return tokens.map((token, idx) => {
      if (token.startsWith("**") && token.endsWith("**")) {
        return <strong key={idx}>{token.slice(2, -2)}</strong>;
      }
      if (token.startsWith("`") && token.endsWith("`")) {
        return <code key={idx} className="inline-code">{token.slice(1, -1)}</code>;
      }
      return token;
    });
  };

  const formattedTime = new Date(message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article className={`message-row ${isUser ? "user-row" : "assistant-row"}`} dir={isFa ? "rtl" : "ltr"}>
      <div className="message-avatar">
        {isUser ? (
          <div className="avatar-user">
            <User size="18" color="currentColor" variant="Linear" />
          </div>
        ) : (
          <div className="avatar-ai">
            <CpuCharge size="18" color="currentColor" variant="Linear" />
          </div>
        )}
      </div>

      <div className="message-content-wrapper">
        <header className="message-header">
          <span className="author-name">
            {isUser ? t("common:user") : t("common:assistant")}
          </span>
          {message.model && !isUser && (
            <span className="model-badge">{message.model}</span>
          )}
          <time className="message-time" dateTime={message.createdAt}>
            {formattedTime}
          </time>
        </header>

        {message.webSources && message.webSources.length > 0 && (
          <div className="rag-sources-container">
            <div className="rag-sources-header">
              <div className="rag-sources-title">
                <Global size="15" color="#818cf8" variant="Linear" />
                <span>{isFa ? "منابع زنده بازیابی‌شده از وب (Web Search RAG):" : "Live Web Sources (Web Search RAG):"}</span>
              </div>
              <span className="rag-sources-count">
                {isFa ? `${message.webSources.length} منبع` : `${message.webSources.length} sources`}
              </span>
            </div>
            <div className="rag-sources-grid">
              {message.webSources.map((src, sIdx) => (
                <a
                  key={sIdx}
                  href={src.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rag-source-card"
                  title={src.snippet || src.title}
                >
                  <span className="rag-source-icon">🌐</span>
                  <div className="rag-source-info">
                    <span className="rag-source-name">{src.source || (isFa ? "وب" : "Web")}</span>
                    <span className="rag-source-item-title">{src.title}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Attached image preview */}
        {(message.imageUrl || (message.attachment?.type === "image" && message.attachment.url)) && (
          <div className="message-image-attachment">
            <div
              className="message-image-wrapper"
              onClick={() =>
                setLightboxUrl(message.imageUrl || message.attachment?.url || null)
              }
              title={isFa ? "کلیک برای بزرگنمایی تصویر" : "Click to enlarge image"}
            >
              <img
                src={message.imageUrl || message.attachment?.url}
                alt={message.attachment?.name || (isFa ? "تصویر ارسالی" : "Attached Image")}
                className="message-attached-img"
                loading="lazy"
              />
              <div className="image-zoom-overlay">
                <SearchZoomIn size="18" color="#ffffff" variant="Linear" />
                <span>{isFa ? "مشاهده تصویر" : "View Image"}</span>
              </div>
            </div>
            {message.attachment?.name && (
              <span className="attachment-caption">{message.attachment.name}</span>
            )}
          </div>
        )}

        <div className="message-body">
          {renderFormattedText(message.text)}
        </div>

        {!isUser && (
          <footer className="message-actions">
            <button
              type="button"
              className="action-btn"
              onClick={handleCopyText}
              title={t("common:copy")}
            >
              {copied ? (
                <>
                  <TickCircle size="14" color="#10b981" variant="Bold" />
                  <span>{t("common:copied")}</span>
                </>
              ) : (
                <>
                  <Copy size="14" color="currentColor" variant="Linear" />
                  <span>{t("common:copy")}</span>
                </>
              )}
            </button>

            <button
              type="button"
              className={`action-btn ${isSpeaking ? "active-speech" : ""}`}
              onClick={handleToggleSpeech}
              title={isSpeaking ? (isFa ? "توقف پخش صوتی" : "Stop Speech") : (isFa ? "پخش صوتی پیام (Text-to-Speech)" : "Read Aloud (Text-to-Speech)")}
            >
              {isSpeaking ? (
                <>
                  <span className="speaking-wave-dot"></span>
                  <Pause size="14" color="currentColor" variant="Bold" />
                  <span>{isFa ? "توقف" : "Stop"}</span>
                </>
              ) : (
                <>
                  <VolumeHigh size="14" color="currentColor" variant="Linear" />
                  <span>{isFa ? "صدا" : "Voice"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              className={`action-btn ${message.liked === true ? "active-like" : ""}`}
              onClick={() => likeMessage(message.id, message.liked === true ? null : true)}
              title={t("common:like")}
            >
              <Like1 size="14" color="currentColor" variant={message.liked === true ? "Bold" : "Linear"} />
            </button>

            <button
              type="button"
              className={`action-btn ${message.liked === false ? "active-dislike" : ""}`}
              onClick={() => likeMessage(message.id, message.liked === false ? null : false)}
              title={t("common:dislike")}
            >
              <Dislike size="14" color="currentColor" variant={message.liked === false ? "Bold" : "Linear"} />
            </button>

            <button
              type="button"
              className="action-btn"
              onClick={handleRegenerate}
              title={t("common:regenerate")}
              disabled={isTyping}
            >
              <Refresh2 size="14" color="currentColor" variant="Linear" />
              <span>{t("common:regenerate")}</span>
            </button>
          </footer>
        )}
      </div>

      {/* Lightbox full-screen image preview modal */}
      {lightboxUrl && (
        <div
          className="image-lightbox-backdrop"
          onClick={() => setLightboxUrl(null)}
        >
          <div
            className="image-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightboxUrl(null)}
              title={isFa ? "بستن" : "Close"}
            >
              <CloseCircle size="22" color="#e2e8f0" variant="Linear" />
            </button>
            <img
              src={lightboxUrl}
              alt={isFa ? "پیش‌نمایش تصویر" : "Image preview"}
              className="lightbox-image"
            />
            <div className="lightbox-footer">
              <span className="lightbox-filename">
                {message.attachment?.name || (isFa ? "تصویر پیوست" : "Attached Image")}
              </span>
              <a
                href={lightboxUrl}
                download={message.attachment?.name || "image.png"}
                className="lightbox-download-btn"
              >
                <DocumentDownload size="16" color="currentColor" variant="Linear" />
                <span>{isFa ? "دانلود تصویر" : "Download Image"}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
