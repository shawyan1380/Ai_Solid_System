"use client";

import { create } from "zustand";
import { generateSmartAiReply } from "@/features/chat/aiResponseGenerator";

export interface ModelConfig {
  id: string;
  name: string;
  provider: string;
  tag: string;
  enabled: boolean;
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
  callsCount: number;
  avgLatencyMs: number;
}

const STORAGE_KEY = "chat_ai_models_config";

export const DEFAULT_MODELS: ModelConfig[] = [
  {
    id: "sina-ai",
    name: "سینا (Sina AI)",
    provider: "موتور تخصصی کدنویسی (Codestral & DeepSeek Coder)",
    tag: "برنامه‌نویس ارشد (Senior Coder)",
    enabled: true,
    temperature: 0.2,
    maxTokens: 8192,
    systemPrompt:
      "شما یک مهندس ارشد نرم‌افزار، معمار سیستم و برنامه‌نویس نخبه (Senior Full-Stack Engineer & Systems Architect) هستید. شما در تمام زبان‌های برنامه‌نویسی و فریم‌ورک‌های مدرن تسلط کامل دارید. اصول شما: ۱) نوشتن کدهای کامل، تست‌شده و بدون هیچ جای خالی یا TODO ۲) رعایت استانداردهای Clean Code، Type Safety در TypeScript و مدیریت جامع خطاها ۳) ارائه فایل‌بندی دقیق و دستورات اجرای ترمینال ۴) پاسخ مستقیم و فنی بدون حاشیه و کلیشه.",
    callsCount: 68400,
    avgLatencyMs: 220,
  },
  {
    id: "dorna-3",
    name: "درنا ۳ (Dorna 3)",
    provider: "پایگاه رایانش ابری هوش مصنوعی",
    tag: "دستیار جامع و مهندسی",
    enabled: true,
    temperature: 0.4,
    maxTokens: 4096,
    systemPrompt:
      "شما یک دستیار هوشمند، تحلیل‌گر فنی و برنامه‌نویس هستید که پاسخ‌های جامع، علمی و همراه با کدهای اصولی و استاندارد به زبان فارسی ارائه می‌دهید.",
    callsCount: 45200,
    avgLatencyMs: 240,
  },
  {
    id: "ava-ai",
    name: "آوا (Ava AI)",
    provider: "گره سبک TensorRT-LLM",
    tag: "دستیار سریع و روزمره",
    enabled: true,
    temperature: 0.65,
    maxTokens: 2048,
    systemPrompt:
      "شما آوا هستید؛ دستیاری بسیار سریع و چابک برای کارهای روزمره، خلاصه‌سازی متون و ترجمه روان.",
    callsCount: 52900,
    avgLatencyMs: 120,
  },
  {
    id: "part-ai",
    name: "پارت (Part AI)",
    provider: "ابر پردازش هوش مصنوعی پارت",
    tag: "تحلیل و پردازش داده",
    enabled: true,
    temperature: 0.4,
    maxTokens: 4096,
    systemPrompt:
      "شما پارت هستید؛ دستیار متخصص در هوش تجاری، بورس، اقتصاد ایران و تحلیل داده‌های مالی.",
    callsCount: 18300,
    avgLatencyMs: 340,
  },
  {
    id: "deepseek-r1",
    name: "دیپ‌سیک (DeepSeek R1)",
    provider: "مدل استدلالی متن‌باز",
    tag: "استدلال عمیق",
    enabled: true,
    temperature: 0.6,
    maxTokens: 8192,
    systemPrompt:
      "استدلال زنجیره‌ای گام‌به‌گام (Chain of Thought) برای مسائل پیچیده ریاضی، منطقی و تحلیلی.",
    callsCount: 22100,
    avgLatencyMs: 650,
  },
];

const loadSavedModels = (): ModelConfig[] => {
  if (typeof window === "undefined") return DEFAULT_MODELS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.error("Failed to load models config:", err);
  }
  return DEFAULT_MODELS;
};

const saveModelsToStorage = (models: ModelConfig[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(models));
  } catch (err) {
    console.error("Failed to persist models:", err);
  }
};

export interface ModelsState {
  models: ModelConfig[];
  toggleModel: (id: string) => void;
  updateModel: (id: string, updates: Partial<ModelConfig>) => void;
  addModel: (model: Omit<ModelConfig, "id">) => ModelConfig;
  deleteModel: (id: string) => void;
  resetToDefaults: () => void;
  recordModelCall: (modelNameOrId: string, latencyMs?: number) => void;
  testPrompt: (
    modelId: string,
    prompt: string
  ) => Promise<{ reply: string; latencyMs: number; tokens: number }>;
}

export const useModelsStore = create<ModelsState>()((set, get) => ({
  models: loadSavedModels(),

  toggleModel: (id: string) => {
    set((state) => {
      const updated = state.models.map((m) =>
        m.id === id ? { ...m, enabled: !m.enabled } : m
      );
      saveModelsToStorage(updated);
      return { models: updated };
    });
  },

  updateModel: (id: string, updates: Partial<ModelConfig>) => {
    set((state) => {
      const updated = state.models.map((m) =>
        m.id === id ? { ...m, ...updates } : m
      );
      saveModelsToStorage(updated);
      return { models: updated };
    });
  },

  addModel: (newModelData) => {
    const newModel: ModelConfig = {
      ...newModelData,
      id: "model-" + Date.now(),
    };
    set((state) => {
      const updated = [...state.models, newModel];
      saveModelsToStorage(updated);
      return { models: updated };
    });
    return newModel;
  },

  deleteModel: (id: string) => {
    set((state) => {
      const updated = state.models.filter((m) => m.id !== id);
      saveModelsToStorage(updated);
      return { models: updated };
    });
  },

  resetToDefaults: () => {
    saveModelsToStorage(DEFAULT_MODELS);
    set({ models: DEFAULT_MODELS });
  },

  recordModelCall: (modelNameOrId: string, latencyMs = 250) => {
    set((state) => {
      const updated = state.models.map((m) => {
        if (
          m.id === modelNameOrId ||
          m.name === modelNameOrId ||
          modelNameOrId.includes(m.name) ||
          m.name.includes(modelNameOrId)
        ) {
          const newCalls = m.callsCount + 1;
          const newLatency = Math.round((m.avgLatencyMs * 4 + latencyMs) / 5);
          return {
            ...m,
            callsCount: newCalls,
            avgLatencyMs: newLatency,
          };
        }
        return m;
      });
      saveModelsToStorage(updated);
      return { models: updated };
    });
  },

  testPrompt: async (modelId: string, prompt: string) => {
    const model = get().models.find((m) => m.id === modelId) || get().models[0];
    const startTime = Date.now();
    let reply = "";
    let latencyMs = 0;
    let tokens = 0;

    try {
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

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          model: model?.name || "درنا ۳ (Dorna 3)",
          systemPrompt: model?.systemPrompt,
          temperature: model?.temperature ?? 0.7,
          apiKey,
          apiEndpoint,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        reply = data.reply;
        latencyMs = data.latencyMs || Date.now() - startTime;
        tokens = data.tokens || Math.max(25, Math.round((prompt.length + reply.length) * 0.75));
      }
    } catch (e) {
      console.warn("Test prompt API error:", e);
    }

    if (!reply) {
      reply = generateSmartAiReply(
        prompt,
        "fa",
        model ? model.name : "درنا ۳ (Dorna 3)",
        model?.systemPrompt,
        model?.temperature
      );
      latencyMs = Date.now() - startTime;
      tokens = Math.max(25, Math.round((prompt.length + reply.length) * 0.75));
    }

    // Record the test call in telemetry metrics
    get().recordModelCall(model.id, latencyMs);

    return { reply, latencyMs, tokens };
  },
}));

// Cross-tab and cross-page automatic synchronization
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        if (Array.isArray(parsed)) {
          useModelsStore.setState({ models: parsed });
        }
      } catch (err) {
        console.error("Storage sync error:", err);
      }
    }
  });
}
