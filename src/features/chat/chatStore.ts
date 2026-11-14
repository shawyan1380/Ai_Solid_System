"use client";

import { create } from "zustand";
import { ChatMessage, Conversation } from "@/types/chat";
import { generateSmartAiReply } from "./aiResponseGenerator";
import { useModelsStore } from "@/features/models/modelsStore";

export interface ChatState {
  connected: boolean;
  messages: ChatMessage[];
  conversations: Conversation[];
  activeConversationId: string;
  isTyping: boolean;
  activeModel: string;
  theme: "dark" | "light";
  sidebarOpen: boolean;
  searchQuery: string;

  setConnected: (connected: boolean) => void;
  setTheme: (theme: "dark" | "light") => void;
  toggleTheme: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setActiveModel: (model: string) => void;
  setSearchQuery: (query: string) => void;
  setIsTyping: (isTyping: boolean) => void;

  addMessage: (message: ChatMessage) => void;
  createNewConversation: (firstMessageText?: string) => string;
  selectConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, newTitle: string) => void;
  clearCurrentConversation: () => void;
  likeMessage: (messageId: string, liked: boolean | null) => void;
  isWebSearchEnabled: boolean;
  toggleWebSearch: () => void;
  setWebSearchEnabled: (enabled: boolean) => void;
  simulateAssistantReply: (
    userPrompt: string,
    lang: string,
    options?: { webSearch?: boolean }
  ) => Promise<void>;
}

const INITIAL_CONVERSATION_ID = "conv-1";

export const useChatStore = create<ChatState>()((set, get) => ({
  connected: false,
  messages: [],
  conversations: [
    {
      id: INITIAL_CONVERSATION_ID,
      title: "گفتگوی جدید",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [],
      model: "سینا (Sina AI)",
    },
  ],
  activeConversationId: INITIAL_CONVERSATION_ID,
  isTyping: false,
  isWebSearchEnabled: true,
  activeModel: "سینا (Sina AI)",
  theme: "dark",
  sidebarOpen: false,
  searchQuery: "",

  toggleWebSearch: () =>
    set((state: ChatState) => ({ isWebSearchEnabled: !state.isWebSearchEnabled })),

  setWebSearchEnabled: (enabled: boolean) => set({ isWebSearchEnabled: enabled }),

  setConnected: (connected: boolean) => set({ connected }),

  setTheme: (theme: "dark" | "light") => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
    set({ theme });
  },

  toggleTheme: () => {
    const nextTheme = get().theme === "dark" ? "light" : "dark";
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", nextTheme);
    }
    set({ theme: nextTheme });
  },

  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
  toggleSidebar: () =>
    set((state: ChatState) => ({ sidebarOpen: !state.sidebarOpen })),

  setActiveModel: (model: string) => set({ activeModel: model }),
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  setIsTyping: (isTyping: boolean) => set({ isTyping }),

  addMessage: (message: ChatMessage) => {
    const { conversations, activeConversationId, messages } = get();
    const updatedMessages = [...messages, message];

    const currentConv = conversations.find(
      (c: Conversation) => c.id === activeConversationId
    );
    let title = currentConv?.title || "گفتگوی جدید";

    // Auto title from the first message
    if (
      (!currentConv || currentConv.messages.length === 0) &&
      message.role === "user"
    ) {
      title =
        message.text.slice(0, 36) + (message.text.length > 36 ? "..." : "");
    }

    const updatedConversations = conversations.some(
      (c: Conversation) => c.id === activeConversationId
    )
      ? conversations.map((conv: Conversation) =>
          conv.id === activeConversationId
            ? {
                ...conv,
                title,
                messages: updatedMessages,
                updatedAt: new Date().toISOString(),
              }
            : conv
        )
      : [
          ...conversations,
          {
            id: activeConversationId,
            title,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            messages: updatedMessages,
            model: get().activeModel,
          },
        ];

    set({
      messages: updatedMessages,
      conversations: updatedConversations,
    });
  },

  createNewConversation: (firstMessageText?: string) => {
    const newId = "conv-" + Date.now();
    const title = firstMessageText
      ? firstMessageText.slice(0, 32) + "..."
      : "گفتگوی جدید";

    const newConv: Conversation = {
      id: newId,
      title,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [],
      model: get().activeModel,
    };

    set((state: ChatState) => ({
      conversations: [newConv, ...state.conversations],
      activeConversationId: newId,
      messages: [],
      sidebarOpen: false,
    }));

    return newId;
  },

  selectConversation: (id: string) => {
    const conv = get().conversations.find((c: Conversation) => c.id === id);
    if (conv) {
      set({
        activeConversationId: id,
        messages: conv.messages,
        activeModel: conv.model || get().activeModel,
        sidebarOpen: false,
      });
    }
  },

  deleteConversation: (id: string) => {
    const { conversations, activeConversationId } = get();
    const filtered = conversations.filter((c: Conversation) => c.id !== id);

    if (filtered.length === 0) {
      const freshId = "conv-" + Date.now();
      const freshConv: Conversation = {
        id: freshId,
        title: "گفتگوی جدید",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: [],
        model: get().activeModel,
      };
      set({
        conversations: [freshConv],
        activeConversationId: freshId,
        messages: [],
      });
      return;
    }

    if (activeConversationId === id) {
      set({
        conversations: filtered,
        activeConversationId: filtered[0].id,
        messages: filtered[0].messages,
      });
    } else {
      set({ conversations: filtered });
    }
  },

  renameConversation: (id: string, newTitle: string) => {
    set((state: ChatState) => ({
      conversations: state.conversations.map((c: Conversation) =>
        c.id === id ? { ...c, title: newTitle } : c
      ),
    }));
  },

  clearCurrentConversation: () => {
    const { activeConversationId, conversations } = get();
    set({
      messages: [],
      conversations: conversations.map((c: Conversation) =>
        c.id === activeConversationId ? { ...c, messages: [] } : c
      ),
    });
  },

  likeMessage: (messageId: string, liked: boolean | null) => {
    const { messages, conversations, activeConversationId } = get();
    const updated = messages.map((m: ChatMessage) =>
      m.id === messageId ? { ...m, liked } : m
    );
    set({
      messages: updated,
      conversations: conversations.map((c: Conversation) =>
        c.id === activeConversationId ? { ...c, messages: updated } : c
      ),
    });
  },

  simulateAssistantReply: async (
    userPrompt: string,
    lang: string,
    options?: { webSearch?: boolean }
  ) => {
    set({ isTyping: true });
    const startTime = Date.now();

    const activeModelName = get().activeModel;
    const models = useModelsStore.getState().models;
    const modelConfig = models.find(
      (m) =>
        m.name === activeModelName ||
        activeModelName.includes(m.name) ||
        m.name.includes(activeModelName)
    );

    let replyText = "";
    let latencyMs = 0;
    let webSources: any[] | undefined = undefined;

    try {
      const activeConversation = get().conversations.find(
        (c) => c.id === get().activeConversationId
      );
      const history = (activeConversation?.messages || []).slice(-6).map((m) => ({
        role: m.role,
        content: m.text,
      }));

      let apiKey: string | undefined;
      let apiEndpoint: string | undefined;
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("admin_system_settings");
          if (raw) {
            const s = JSON.parse(raw);
            if (s.llmProvider !== "free-live" && s.customApiKey) {
              apiKey = s.customApiKey;
              apiEndpoint = s.customApiEndpoint;
            }
          }
        } catch {}
      }

      const webSearch = options?.webSearch ?? get().isWebSearchEnabled;

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userPrompt,
          model: activeModelName,
          systemPrompt: modelConfig?.systemPrompt,
          temperature: modelConfig?.temperature,
          history,
          apiKey,
          apiEndpoint,
          webSearch,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        replyText = data.reply;
        latencyMs = data.latencyMs || Date.now() - startTime;
        webSources = data.webSources;
      }
    } catch (apiErr) {
      console.warn("API call failed, falling back to generator:", apiErr);
    }

    if (!replyText) {
      replyText = generateSmartAiReply(
        userPrompt,
        lang,
        activeModelName,
        modelConfig?.systemPrompt,
        modelConfig?.temperature ?? 0.7
      );
      latencyMs = Date.now() - startTime;
    }

    if (modelConfig) {
      useModelsStore.getState().recordModelCall(modelConfig.id, latencyMs);
    }

    const botMessage: ChatMessage = {
      id: "bot-" + Date.now(),
      author: activeModelName,
      role: "assistant",
      text: replyText,
      createdAt: new Date().toISOString(),
      model: activeModelName,
      webSources,
    };

    get().addMessage(botMessage);
    set({ isTyping: false });
  },
}));
