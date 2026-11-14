"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import { useModelsStore } from "@/features/models/modelsStore";
import { useAuthStore } from "@/features/auth/authStore";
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
  const [hasNotifications, setHasNotifications] = useState(true);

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
        <div className="dribbble-model-pill-wrap">
          <button
            type="button"
            className="dribbble-model-pill"
            onClick={() => setShowModelDropdown(!showModelDropdown)}
            title="انتخاب مدل هوش مصنوعی"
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
                    <span className="model-option-desc">{m.provider}</span>
                  </div>
                  <span className="model-option-tag">{m.tag}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Plan Badge Pill (Free Plan / Pro) */}
        <Link href="/admin" className="dribbble-plan-pill" title="مشاهده پلن و ارتقا">
          <span>{user?.plan ? `پلن ${user.plan}` : isFa ? "پلن رایگان" : "Free Plan"}</span>
        </Link>

        {/* Notification Bell */}
        <button
          type="button"
          className="dribbble-icon-circle-btn"
          title="اعلان‌ها و رویدادهای سیستم"
          onClick={() => {
            setHasNotifications(false);
            showToast(isFa ? "تمامی اعلان‌ها خوانده شدند" : "Notifications cleared");
          }}
        >
          <Notification size="17" color="currentColor" variant="Linear" />
          {hasNotifications && <span className="notification-badge-dot"></span>}
        </button>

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

