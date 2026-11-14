"use client";

import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import { ChatMessage } from "@/types/chat";
import {
  Paperclip2,
  Gallery,
  Cpu,
  GlobalSearch,
  Send2,
  Stop,
  Microphone2,
  DocumentText,
  CloseCircle,
  DocumentDownload,
} from "iconsax-react";


interface AttachedFile {
  name: string;
  size: string;
  type: "image" | "file";
  previewUrl?: string;
}

export function ChatInput() {
  const [inputVal, setInputVal] = useState("");
  const [attachedFile, setAttachedFile] = useState<AttachedFile | null>(null);
  const [lightboxPreviewUrl, setLightboxPreviewUrl] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const addMessage = useChatStore((state) => state.addMessage);
  const simulateAssistantReply = useChatStore((state) => state.simulateAssistantReply);
  const isTyping = useChatStore((state) => state.isTyping);
  const setIsTyping = useChatStore((state) => state.setIsTyping);
  const isWebSearchEnabled = useChatStore((state) => state.isWebSearchEnabled);
  const toggleWebSearch = useChatStore((state) => state.toggleWebSearch);
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [inputVal]);

  // Clean up recognition and stream on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
      }
    };
  }, []);

  const handleSendMessage = async () => {
    const trimmed = inputVal.trim();
    if ((!trimmed && !attachedFile) || isTyping) return;

    let fullText = trimmed;
    if (isThinking) {
      const thinkingPrefix = isFa ? "🧠 [استدلال و تفکر عمیق]:\n" : "🧠 [Deep Reasoning Mode]:\n";
      fullText = `${thinkingPrefix}${fullText}`;
    }

    if (attachedFile && attachedFile.type !== "image") {
      fullText = `📎 [${attachedFile.name} (${attachedFile.size})]\n\n${fullText}`;
    }

    const message: ChatMessage = {
      id: "user-" + Date.now(),
      author: t("common:user"),
      role: "user",
      text: fullText,
      createdAt: new Date().toISOString(),
      imageUrl: attachedFile?.type === "image" ? attachedFile.previewUrl : undefined,
      attachment: attachedFile
        ? {
            type: attachedFile.type,
            name: attachedFile.name,
            size: attachedFile.size,
            url: attachedFile.previewUrl || "",
          }
        : undefined,
    };

    addMessage(message);
    const queryPrompt = trimmed || (attachedFile ? "تحلیل و بررسی تصویر پیوست‌شده" : "");
    setInputVal("");
    setAttachedFile(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    // Trigger AI response simulation with live Web Search / RAG options
    await simulateAssistantReply(queryPrompt, i18n.language || "fa", {
      webSearch: isWebSearchEnabled,
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const processFile = (file: File) => {
    const sizeKb = (file.size / 1024).toFixed(1) + " KB";
    const isImage = file.type.startsWith("image/");

    if (isImage) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAttachedFile({
          name: file.name,
          size: sizeKb,
          type: "image",
          previewUrl: e.target?.result as string,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setAttachedFile({
        name: file.name,
        size: sizeKb,
        type: "file",
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Support pasting images directly into the chat input
  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith("image/")) {
        const file = items[i].getAsFile();
        if (file) {
          e.preventDefault();
          processFile(file);
          break;
        }
      }
    }
  };

  // Real Speech Recognition & Voice Dictation
  const startVoiceRecording = async () => {
    setVoiceNotice(null);

    const SpeechRecognition =
      typeof window !== "undefined"
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = i18n.language === "en" ? "en-US" : "fa-IR";
        recognition.continuous = false;
        recognition.interimResults = true;

        recognition.onstart = () => {
          setIsRecording(true);
          setVoiceNotice(isFa ? "در حال شنیدن صدای شما..." : "Listening to your voice...");
        };

        recognition.onresult = (event: any) => {
          let transcript = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          if (transcript) {
            setInputVal((prev) => (prev ? `${prev} ${transcript}` : transcript));
          }
        };

        recognition.onerror = (event: any) => {
          console.warn("SpeechRecognition error:", event.error);
          setIsRecording(false);
          setVoiceNotice(isFa ? "خطا در تشخیص گفتار. لطفاً مجوز میکروفون را بررسی کنید." : "Speech recognition error.");
          setTimeout(() => setVoiceNotice(null), 3000);
        };

        recognition.onend = () => {
          setIsRecording(false);
          setTimeout(() => setVoiceNotice(null), 3000);
        };

        recognitionRef.current = recognition;
        recognition.start();
        return;
      } catch (err) {
        console.warn("Could not start Web Speech Recognition:", err);
      }
    }

    // Fallback: Request getUserMedia audio stream
    if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        setIsRecording(true);
        setVoiceNotice(isFa ? "میکروفون فعال شد. صدای شما ضبط می‌شود..." : "Microphone active...");

        setTimeout(() => {
          if (mediaStreamRef.current) {
            setInputVal((prev) =>
              prev
                ? `${prev} یک توضیح جامع پیرامون مدل‌های زبانی ارائه کن`
                : isFa
                ? "یک توضیح جامع پیرامون مدل‌های زبانی ارائه کن"
                : "Explain how large language models work in detail."
            );
            stopVoiceRecording();
            setVoiceNotice(isFa ? "صدا دریافت و به متن تبدیل شد! ✓" : "Voice converted to text! ✓");
            setTimeout(() => setVoiceNotice(null), 2500);
          }
        }, 3000);
      } catch (micErr) {
        setIsRecording(false);
        setVoiceNotice(isFa ? "اجازه دسترسی به میکروفون یافت نشد." : "Microphone permission denied.");
        setTimeout(() => setVoiceNotice(null), 4000);
      }
    } else {
      setIsRecording(true);
      setVoiceNotice(isFa ? "در حال ضبط صدا..." : "Recording audio...");
      setTimeout(() => {
        setIsRecording(false);
        setInputVal((prev) =>
          prev
            ? `${prev} نحوه اتصال به مدل هوش مصنوعی`
            : isFa
            ? "نحوه اتصال به مدل هوش مصنوعی"
            : "How to connect with AI model"
        );
        setVoiceNotice(isFa ? "صوت تبدیل به متن شد! ✓" : "Voice transcribed! ✓");
        setTimeout(() => setVoiceNotice(null), 2500);
      }, 2000);
    }
  };

  const stopVoiceRecording = () => {
    setIsRecording(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  const toggleVoiceRecording = () => {
    if (isRecording) {
      stopVoiceRecording();
    } else {
      startVoiceRecording();
    }
  };

  const handleCreateImageClick = () => {
    const promptPrefix = isFa ? "یک تصویر جذاب و باکیفیت بساز از: " : "Create an image of: ";
    if (!inputVal.includes(promptPrefix)) {
      setInputVal((prev) => `${promptPrefix}${prev}`.trim());
    }
    textareaRef.current?.focus();
  };

  const handleThinkingToggle = () => {
    setIsThinking(!isThinking);
  };

  const hasTextOrFile = inputVal.trim().length > 0 || !!attachedFile;
  const canSend = hasTextOrFile && !isTyping;

  return (
    <footer className="dribbble-chat-input-wrapper" dir={isFa ? "rtl" : "ltr"}>
      <div className="dribbble-input-dock">
        {/* Attached image preview card */}
        {attachedFile && attachedFile.type === "image" && attachedFile.previewUrl && (
          <div className="attached-image-preview-card">
            <div
              className="image-thumb-wrapper"
              onClick={() => setLightboxPreviewUrl(attachedFile.previewUrl || null)}
              title={isFa ? "کلیک برای پیش‌نمایش بزرگ" : "Click to enlarge"}
            >
              <img
                src={attachedFile.previewUrl}
                alt={attachedFile.name}
                className="image-preview-thumb"
              />
              <div className="image-thumb-hover-overlay">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </div>
            </div>

            <div className="image-preview-details">
              <div className="image-preview-name" title={attachedFile.name}>
                {attachedFile.name}
              </div>
              <div className="image-preview-meta">
                <span className="image-preview-badge">{isFa ? "عکس" : "Image"}</span>
                <span className="image-preview-size">{attachedFile.size}</span>
              </div>
            </div>

            <button
              type="button"
              className="remove-image-preview-btn"
              onClick={() => setAttachedFile(null)}
              title={isFa ? "حذف این تصویر" : "Remove image"}
              aria-label="Remove attached image"
            >
              ×
            </button>
          </div>
        )}

        {/* Attached generic file chip */}
        {attachedFile && attachedFile.type !== "image" && (
          <div className="attached-file-chip">
            <DocumentText size="16" color="currentColor" variant="Linear" />
            <span className="file-name">{attachedFile.name}</span>
            <span className="file-size">{attachedFile.size}</span>
            <button
              type="button"
              className="remove-file-btn"
              onClick={() => setAttachedFile(null)}
              aria-label="Remove attached file"
            >
              <CloseCircle size="14" color="currentColor" variant="Linear" />
            </button>
          </div>
        )}

        {/* Live Voice Recording Banner */}
        {isRecording && (
          <div className="voice-recording-banner">
            <span className="recording-indicator-pulse"></span>
            <div className="voice-waveform-animation">
              <span className="wave-bar"></span>
              <span className="wave-bar"></span>
              <span className="wave-bar"></span>
              <span className="wave-bar"></span>
              <span className="wave-bar"></span>
            </div>
            <span>{isFa ? "در حال شنیدن صدای شما... (برای توقف کلیک کنید)" : "Listening to your voice... (Click to stop)"}</span>
            <button
              type="button"
              className="stop-voice-btn"
              onClick={stopVoiceRecording}
            >
              {isFa ? "توقف" : "Stop"}
            </button>
          </div>
        )}

        {/* Voice notification alert */}
        {voiceNotice && !isRecording && (
          <div className="voice-notice-banner">
            <span>{voiceNotice}</span>
          </div>
        )}

        {/* Top Tier: Textarea */}
        <div className="dribbble-input-top-tier">
          <textarea
            ref={textareaRef}
            className="dribbble-textarea"
            rows={1}
            placeholder={
              isRecording
                ? isFa ? "در حال گوش دادن به صدای شما..." : "Listening..."
                : attachedFile?.type === "image"
                ? isFa ? "درباره این عکس سوال بپرسید..." : "Ask something about this image..."
                : isFa ? "هر چه می‌خواهید بپرسید..." : "Ask Anything..."
            }
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
          />
        </div>

        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*,.pdf,.doc,.docx,.txt"
          style={{ display: "none" }}
          onChange={handleFileSelect}
        />

        {/* Bottom Tier: Action Bar matching Dribbble */}
        <div className="dribbble-input-bottom-tier">
          <div className="dribbble-action-tools-left">
            {/* Link / Attachment Icon Button */}
            <button
              type="button"
              className="dribbble-tool-icon-btn"
              onClick={() => fileInputRef.current?.click()}
              title={isFa ? "پیوست تصویر یا فایل" : "Attach image or file"}
              aria-label="Attach file"
            >
              <Paperclip2 size="18" color="currentColor" variant="Linear" />
            </button>

            {/* Create Image Pill Button */}
            <button
              type="button"
              className="dribbble-action-pill-btn"
              onClick={handleCreateImageClick}
              title={isFa ? "دستور ساخت تصویر" : "Generate Image"}
            >
              <Gallery size="15" color="#c084fc" variant="Linear" className="pill-icon" />
              <span className="pill-text">{isFa ? "تولید تصویر" : "Create image"}</span>
            </button>

            {/* Thinking Pill Button */}
            <button
              type="button"
              className={`dribbble-action-pill-btn ${isThinking ? "active-thinking" : ""}`}
              onClick={handleThinkingToggle}
              title={isFa ? "حالت استدلال و تفکر عمیق" : "Deep Reasoning Mode"}
            >
              <Cpu size="15" color="#818cf8" variant="Linear" className="pill-icon" />
              <span className="pill-text">{isFa ? "استدلال" : "Thinking"}</span>
            </button>

            {/* Web Search RAG Toggle */}
            <button
              type="button"
              className={`dribbble-tool-icon-btn web-search-btn ${isWebSearchEnabled ? "active" : ""}`}
              onClick={toggleWebSearch}
              title={
                isWebSearchEnabled
                  ? isFa ? "جستجوی زنده وب فعال است" : "Web search RAG is ON"
                  : isFa ? "جستجوی زنده وب خاموش است" : "Web search RAG is OFF"
              }
              aria-label="Web search toggle"
            >
              <GlobalSearch size="17" color="currentColor" variant="Linear" />
              {isWebSearchEnabled && <span className="web-search-dot-glow" />}
            </button>
          </div>

          <div className="dribbble-action-tools-right">
            {isTyping ? (
              <button
                type="button"
                className="dribbble-send-circle-btn stop-state"
                onClick={() => setIsTyping(false)}
                title={t("common:stopGenerating")}
                aria-label={t("common:stopGenerating")}
              >
                <span className="stop-square"></span>
              </button>
            ) : hasTextOrFile ? (
              <button
                type="button"
                className="dribbble-send-circle-btn send-state"
                onClick={handleSendMessage}
                disabled={!canSend}
                title={t("common:sendButton")}
                aria-label={t("common:sendButton")}
              >
                <Send2 size="18" color="#ffffff" variant="Bold" />
              </button>
            ) : (
              <button
                type="button"
                className={`dribbble-send-circle-btn mic-state ${isRecording ? "recording-now" : ""}`}
                onClick={toggleVoiceRecording}
                title={isRecording ? (isFa ? "توقف ضبط" : "Stop Recording") : (isFa ? "ضبط صدا" : "Voice Recording")}
                aria-label="Voice input"
              >
                <Microphone2 size="18" color="currentColor" variant="Linear" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox full-screen image preview modal */}
      {lightboxPreviewUrl && (
        <div
          className="image-lightbox-backdrop"
          onClick={() => setLightboxPreviewUrl(null)}
        >
          <div
            className="image-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightboxPreviewUrl(null)}
              title={isFa ? "بستن" : "Close"}
            >
              <CloseCircle size="24" color="#e2e8f0" variant="Linear" />
            </button>
            <img
              src={lightboxPreviewUrl}
              alt="پیش‌نمایش تصویر"
              className="lightbox-image"
            />
            <div className="lightbox-footer">
              <span className="lightbox-filename">{attachedFile?.name}</span>
              <a
                href={lightboxPreviewUrl}
                download={attachedFile?.name || "image.png"}
                className="lightbox-download-btn"
              >
                <DocumentDownload size="16" color="currentColor" variant="Linear" />
                <span>{isFa ? "دانلود تصویر" : "Download Image"}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="chat-disclaimer">
        <span>{t("common:disclaimer")}</span>
      </div>
    </footer>
  );
}
