"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export default function NotFound() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "fa";
  const isFa = currentLang.startsWith("fa");

  return (
    <main className="not-found-root" dir={isFa ? "rtl" : "ltr"}>
      {/* Background ambient lighting glow */}
      <div className="not-found-ambient-glow" aria-hidden="true" />
      <div className="not-found-ambient-glow-secondary" aria-hidden="true" />

      {/* Top Header with Brand & Language Switcher */}
      <header className="not-found-header">
        <Link href="/" className="not-found-brand">
          <div className="brand-logo-glow">
            <img
              src="/tabbar-icon.png"
              alt="ChatAiBase"
              width={34}
              height={34}
              style={{ borderRadius: "8px", objectFit: "cover", display: "block" }}
            />
          </div>
          <span className="not-found-brand-text">
            {isFa ? "هوش مصنوعی پارسی" : "ChatAiBase"}
          </span>
        </Link>
        <div className="not-found-lang-wrapper">
          <LanguageSwitcher />
        </div>
      </header>

      {/* Main 404 Card */}
      <div className="not-found-content-card">
        <div className="not-found-badge">
          <span className="badge-pulse-dot" />
          <span>{t("common:notFound.badge", isFa ? "خطای ۴۰۴" : "Error 404")}</span>
        </div>

        <div className="not-found-code-wrapper">
          <span className="not-found-huge-number">404</span>
          <div className="not-found-code-glow-blur" aria-hidden="true">
            404
          </div>
        </div>

        <h1 className="not-found-title">
          {t("common:notFound.title", isFa ? "صفحه مورد نظر پیدا نشد" : "Page Not Found")}
        </h1>

        <p className="not-found-subtitle">
          {t(
            "common:notFound.subtitle",
            isFa
              ? "متأسفانه صفحه‌ای که به دنبال آن بودید تغییر آدرس داده، حذف شده یا از ابتدا وجود نداشته است."
              : "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."
          )}
        </p>

        {/* Action Buttons */}
        <div className="not-found-actions">
          <Link href="/chat" className="not-found-primary-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>{t("common:notFound.startChat", isFa ? "ورود به چت هوش مصنوعی" : "Launch AI Chat")}</span>
          </Link>

          <Link href="/" className="not-found-secondary-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>{t("common:notFound.backHome", isFa ? "بازگشت به صفحه اصلی" : "Back to Home")}</span>
          </Link>
        </div>

        <span className="not-found-help-text">
          {t(
            "common:notFound.helpText",
            isFa
              ? "می‌توانید مستقیماً وارد محیط گفتگوی هوش مصنوعی شوید یا زبان را تغییر دهید."
              : "You can jump straight into the AI chat interface or switch the language above."
          )}
        </span>
      </div>
    </main>
  );
}
