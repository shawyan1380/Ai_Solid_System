"use client";

import { useEffect } from "react";
import { ChatSidebar } from "@/components/chat/ChatSidebar";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { ChatInput } from "@/components/chat/ChatInput";
import { useChatStore } from "@/features/chat/chatStore";
import { ChatService } from "@/features/chat/chatService";

const chatService = new ChatService();

export default function ChatPage() {
  const messages = useChatStore((state) => state.messages);
  const setConnected = useChatStore((state) => state.setConnected);
  const addMessage = useChatStore((state) => state.addMessage);

  useEffect(() => {
    let mounted = true;
    const initChat = async () => {
      try {
        await chatService.init("/hubs/chat", (msg) => {
          if (mounted) addMessage(msg);
        });
        if (mounted) setConnected(true);
      } catch {
        // Graceful fallback to Smart AI Demo Mode
        if (mounted) setConnected(false);
      }
    };

    initChat();

    return () => {
      mounted = false;
      chatService.dispose().catch(() => {});
    };
  }, [addMessage, setConnected]);

  return (
    <div className="chat-layout-container">
      <ChatSidebar />
      <div className="chat-main-panel">
        <ChatHeader />
        <main className="chat-content-area">
          <ChatWindow messages={messages} />
          <ChatInput />
        </main>
      </div>
    </div>
  );
}
