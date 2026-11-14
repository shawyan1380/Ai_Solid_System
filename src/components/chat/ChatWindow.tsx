"use client";

import { useEffect, useRef } from "react";
import { ChatMessage } from "@/types/chat";
import { MessageBubble } from "./MessageBubble";
import { ChatHero } from "./ChatHero";
import { useChatStore } from "@/features/chat/chatStore";
import { useTranslation } from "react-i18next";

interface ChatWindowProps {
  messages: ChatMessage[];
}

export function ChatWindow({ messages }: ChatWindowProps) {
  const { t } = useTranslation();
  const isTyping = useChatStore((state) => state.isTyping);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (messages.length === 0) {
    return (
      <div className="chat-window-scrollable" ref={scrollRef}>
        <ChatHero />
      </div>
    );
  }

  return (
    <div className="chat-window-scrollable" ref={scrollRef}>
      <div className="messages-stream">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isTyping && (
          <div className="message-row assistant-row typing-row">
            <div className="message-avatar">
              <div className="avatar-ai avatar-pulse">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>
            <div className="typing-indicator-container">
              <div className="typing-dots">
                <span className="dot dot-1"></span>
                <span className="dot dot-2"></span>
                <span className="dot dot-3"></span>
              </div>
              <span className="typing-label">{t("common:typing")}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
