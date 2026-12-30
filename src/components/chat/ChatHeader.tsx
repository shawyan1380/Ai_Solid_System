"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import { useModelsStore } from "@/features/models/modelsStore";
import { useAuthStore } from "@/features/auth/authStore";
import { useNotificationStore } from "@/features/notifications/notificationStore";
import { NotificationDropdown } from "@/components/chat/NotificationDropdown";
import { AppSelect } from "@/components/common/Select";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import Link from "next/link";
import {
  HambergerMenu,
  ArrowDown2,
  Notification,
  Sun1,
  Moon,
  DocumentDownload,
  Trash,
} from "iconsax-react";

const getLocalizedModelTag = (m: { id: string; tag: string }, isFa: boolean) => {
  if (isFa) return m.tag;
  if (m.id === "sina-ai") return "Senior Coder";
  if (m.id === "dorna-3") return "General & Engineering";
  if (m.id === "ava-ai") return "Fast Daily Assistant";
  if (m.id === "maral-7b") return "Creative Persian LLM";
  return m.tag;
};

const getLocalizedModelProvider = (m: { id: string; provider: string }, isFa: boolean) => {
  if (isFa) return m.provider;
  if (m.id === "sina-ai") return "Specialized Coding Engine";
  if (m.id === "dorna-3") return "AI Cloud Computing Base";
  if (m.id === "ava-ai") return "TensorRT-LLM Lightweight Node";
  if (m.id === "maral-7b") return "Mistral 7B Fine-Tuned Engine";
  return m.provider;
};

export function ChatHeader() {
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");
  const toggleSidebar = useChatStore((state) => state.toggleSidebar);
  const activeModel = useChatStore((state) => state.activeModel);
  const setActiveModel = useChatStore((state) => state.setActiveModel);
  const messages = useChatStore((state) => state.messages);
  const clearCurrentConversation = useChatStore((state) => state.clearCurrentConversation);
  const theme = useChatStore((state) => state.theme);
  const toggleTheme = useChatStore((state) => state.toggleTheme);
  const { user } = useAuthStore();
  const allModels = useModelsStore((state) => state.models);
  const enabledModels = allModels.filter((m) => m.enabled);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = useNotificationStore((state) => state.notifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const notifWrapperRef = useRef<HTMLDivElement>(null);
  const modelDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        notifWrapperRef.current &&
        !notifWrapperRef.current.contains(e.target as Node)
      ) {
        setShowNotifications(false);
      }
      if (
        modelDropdownRef.current &&
        !modelDropdownRef.current.contains(e.target as Node)
      ) {
        setShowModelDropdown(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowNotifications(false);
        setShowModelDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleExport = () => {
    if (messages.length === 0) return;
    const content = messages
      .map(
        (m) =>
          `[${new Date(m.createdAt).toLocaleString()}] ${m.author || "Assistant"}:\n${m.text}\n`
      )
      .join("\n---\n\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chat-export-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("common:exportChat") + " ✓");
  };

  const handleShare = async () => {
    try {
      if (typeof window !== "undefined") {
        await navigator.clipboard.writeText(window.location.href);
        showToast(t("common:copied"));
      }
    } catch {
      // fallback
    }
  };

  return (
    <header className="dribbble-chat-header" dir={isFa ? "rtl" : "ltr"}>
      {toastMessage && <div className="header-toast-floating">{toastMessage}</div>}

      <div className="header-left-col">
        <button
          type="button"
          className="sidebar-toggle-btn"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          <HambergerMenu size="20" color="currentColor" variant="Linear" />
        </button>

        {/* Dribbble Main Title */}
        <h1 className="dribbble-header-title">{isFa ? "چت" : "Chat"}</h1>
      </div>

      <div className="header-right-col">
        {/* Model Selector Pill */}
        <div className="dribbble-model-pill-wrap" ref={modelDropdownRef}>
          <button
            type="button"
            className="dribbble-model-pill"
            onClick={() => {
              setShowModelDropdown(!showModelDropdown);
              setShowNotifications(false);
            }}
            title={isFa ? "انتخاب مدل هوش مصنوعی" : "Select AI Model"}
          >
            <span className="model-pill-text">
              {activeModel ? activeModel.toUpperCase() : "GPT MODEL 03"}
            </span>
            <ArrowDown2
              size="14"
              color="currentColor"
              variant="Linear"
              className={`chevron-icon ${showModelDropdown ? "open" : ""}`}
            />
          </button>

          {showModelDropdown && (
            <div className="dribbble-model-dropdown-menu" onClick={(e) => e.stopPropagation()}>
              <div className="dropdown-title">{isFa ? "انتخاب مدل زبانی فعال" : "Select Active LLM"}</div>
              {enabledModels.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`model-option-item ${m.name === activeModel ? "selected" : ""}`}
                  onClick={() => {
                    setActiveModel(m.name);
                    setShowModelDropdown(false);
                    showToast(isFa ? `مدل به ${m.name} تغییر یافت` : `Switched to ${m.name}`);
                  }}
                >
                  <div className="model-option-info">
                    <span className="model-option-name">{m.name}</span>
                    <span className="model-option-desc">{getLocalizedModelProvider(m, isFa)}</span>
                  </div>
                  <span className="model-option-tag">{getLocalizedModelTag(m, isFa)}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Plan Badge Pill (Free Plan / Pro) */}
        <Link href="/admin" className="dribbble-plan-pill" title={isFa ? "مشاهده پلن و ارتقا" : "View Plans & Upgrade"}>
          <span>{user?.plan ? (isFa ? `پلن ${user.plan}` : `Plan: ${user.plan}`) : isFa ? "پلن رایگان" : "Free Plan"}</span>
        </Link>

        {/* Notification Bell with Dropdown Panel */}
        <div className="notification-bell-wrapper" ref={notifWrapperRef}>
          <button
            type="button"
            className={`dribbble-icon-circle-btn ${showNotifications ? "active" : ""}`}
            title={isFa ? "اعلان‌ها و رویدادهای سیستم" : "System Notifications"}
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowModelDropdown(false);
            }}
            aria-expanded={showNotifications}
          >
            <Notification size="17" color="currentColor" variant={showNotifications ? "Bold" : "Linear"} />
            {unreadCount > 0 && (
              <span className="notification-badge-count">
                {unreadCount > 9 ? "+9" : unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <NotificationDropdown onClose={() => setShowNotifications(false)} />
          )}
        </div>

        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* Theme Toggle */}
        <button
          type="button"
          className="dribbble-icon-circle-btn"
          onClick={toggleTheme}
          title={theme === "dark" ? t("common:themeLight") : t("common:themeDark")}
        >
          {theme === "dark" ? (
            <Sun1 size="16" color="currentColor" variant="Linear" />
          ) : (
            <Moon size="16" color="currentColor" variant="Linear" />
          )}
        </button>

        {/* Export and Clear Action Icons */}
        {messages.length > 0 && (
          <div className="header-aux-actions">
            <button
              type="button"
              className="dribbble-icon-circle-btn"
              onClick={handleExport}
              title={t("common:exportChat")}
            >
              <DocumentDownload size="16" color="currentColor" variant="Linear" />
            </button>
            <button
              type="button"
              className="dribbble-icon-circle-btn clear-danger"
              onClick={clearCurrentConversation}
              title={t("common:clearChat")}
            >
              <Trash size="16" color="currentColor" variant="Linear" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

