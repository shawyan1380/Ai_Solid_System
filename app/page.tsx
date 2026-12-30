"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/authStore";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import {
  Messages1,
  Setting2,
  LoginCurve,
  User,
  Lock,
  Code,
  Cpu,
  Book1,
  Flash,
} from "iconsax-react";

export default function HomePage() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "fa";
  const isFa = currentLang.startsWith("fa");

  const { user, isAuthenticated, logout } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStartChat = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAuthenticated) {
      router.push("/chat");
    } else {
      router.push("/login?redirect=/chat");
    }
  };

  const chatDestination = mounted && isAuthenticated ? "/chat" : "/login?redirect=/chat";

  return (
    <div className="home-root" dir={isFa ? "rtl" : "ltr"}>
      {/* Ambient background glows */}
      <div className="home-ambient-glow" aria-hidden="true" />
      <div className="home-ambient-glow-secondary" aria-hidden="true" />

      {/* Top Navbar */}
      <header className="home-navbar">
        <div className="home-nav-container">
          <Link href="/" className="home-brand">
            <div className="home-brand-logo">
              <img
                src="/tabbar-icon.png"
                alt="ChatAiBase"
                width={36}
                height={36}
                style={{ borderRadius: "10px", objectFit: "cover", display: "block" }}
              />
            </div>
            <div className="home-brand-meta">
              <span className="home-brand-title">
                {isFa ? "هوش مصنوعی پارسی" : "Persian AI"}
              </span>
              <span className="home-brand-subtitle">ChatAiBase</span>
            </div>
          </Link>

          <div className="home-nav-actions">
            <LanguageSwitcher />

            {mounted && isAuthenticated ? (
              <div className="home-user-pill">
                <span className="user-avatar-icon">
                  <User size="16" variant="Bulk" />
                </span>
                <span className="user-name-text">{user?.name || (isFa ? "کاربر گرامی" : "User")}</span>
                <button
                  type="button"
                  onClick={logout}
                  className="home-logout-btn"
                  title={isFa ? "خروج از حساب" : "Log out"}
                >
                  {isFa ? "خروج" : "Log out"}
                </button>
              </div>
            ) : (
              <Link href="/login?redirect=/chat" className="home-nav-login-btn">
                {isFa ? "ورود / ثبت‌نام" : "Log in / Register"}
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="home-main">
        <section className="home-hero-card">
          <div className="home-feature-badge">
            <span className="feature-badge-dot" />
            <span>
              {isFa
                ? "🚀 مجهز به مدل برنامه‌نویس ارشد و وب‌گردی زنده (Live Web Search RAG)"
                : "🚀 Powered by Senior Developer LLM & Live Web Search RAG"}
            </span>
          </div>

          <h1 className="home-hero-title">
            {t("common:welcome", "به سامانه هوش مصنوعی پارسی خوش آمدید")}
          </h1>

          <p className="home-hero-desc">
            {t(
              "common:description",
              "پلتفرم چت و پردازش زبان طبیعی بومی با پشتیبانی از مدل‌های درنا، مارال، سینا و آوا با Next.js و رابط کاربری مدرن."
            )}
          </p>

          {/* Primary Action Buttons */}
          <div className="home-hero-actions">
            <Link
              href={chatDestination}
              onClick={handleStartChat}
              className="home-cta-primary-btn"
            >
              <Messages1 size="20" variant="Bold" />
              <span>{t("common:startChat", "ورود به گفتگوی هوشمند")}</span>
            </Link>

            {mounted && !isAuthenticated ? (
              <Link href="/login?redirect=/chat" className="home-cta-secondary-btn">
                <LoginCurve size="18" variant="Bold" />
                <span>{isFa ? "احراز هویت و لاگین (OTP / رمز)" : "Authentication & Login (OTP / Password)"}</span>
              </Link>
            ) : (
              <Link href="/admin" className="home-cta-secondary-btn">
                <Setting2 size="18" variant="Bold" />
                <span>{isFa ? "پنل مدیریت سیستم (ادمین)" : "Admin Dashboard"}</span>
              </Link>
            )}
          </div>

          <div className="home-auth-notice">
            <span className="notice-icon">
              <Lock size="16" color="#818cf8" variant="Bulk" />
            </span>
            <span>
              {mounted && isAuthenticated
                ? isFa
                  ? `ورود با حساب «${user?.name}» انجام شده است. آماده گفتگو در محیط چت هستید.`
                  : `Signed in as "${user?.name}". Ready for conversation in chat workspace.`
                : isFa
                ? "برای ورود به محیط چت، ابتدا احراز هویت سریع از طریق پیامک (OTP) یا رمز عبور انجام می‌شود."
                : "Quick authentication via SMS (OTP) or password is required before entering chat."}
            </span>
          </div>
        </section>

        {/* 4 Supported AI Models Grid */}
        <section className="home-models-section">
          <h2 className="home-section-title">
            {isFa ? "مدل‌های هوش مصنوعی فعال در سامانه" : "Active AI Language Models"}
          </h2>
          <div className="home-models-grid">
            <div className="home-model-card highlight-card">
              <div className="model-card-header">
                <span className="model-card-tag tag-code" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Code size="16" variant="Bulk" />
                  <span>{isFa ? "کدنویسی و فنی" : "Coding & Technical"}</span>
                </span>
                <span className="model-card-badge">Codestral Engine</span>
              </div>
              <h3 className="model-card-name">{isFa ? "سینا (Sina AI)" : "Sina AI (Codestral)"}</h3>
              <p className="model-card-desc">
                {isFa
                  ? "مهندس ارشد نرم‌افزار؛ متخصص در تولید کدهای کامل، معماری تمیز Next.js، ری‌اکت، پایتون و دیباگ هوشمند."
                  : "Senior software engineer; specialized in clean Next.js/React architecture, full code generation, Python & debugging."}
              </p>
            </div>

            <div className="home-model-card">
              <div className="model-card-header">
                <span className="model-card-tag" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Cpu size="16" variant="Bulk" />
                  <span>{isFa ? "مدل جامع" : "General Purpose"}</span>
                </span>
                <span className="model-card-badge">vLLM Cluster</span>
              </div>
              <h3 className="model-card-name">{isFa ? "درنا ۳ (Dorna 3)" : "Dorna 3 (General LLM)"}</h3>
              <p className="model-card-desc">
                {isFa
                  ? "دستیار پیشرفته زبان فارسی برای نامه‌نگاری رسمی، پاسخ به پرسش‌های عمومی، تحلیل اداری و استدلال علمی."
                  : "Advanced general assistant for formal correspondence, public queries, administrative analysis & reasoning."}
              </p>
            </div>

            <div className="home-model-card">
              <div className="model-card-header">
                <span className="model-card-tag" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Book1 size="16" variant="Bulk" />
                  <span>{isFa ? "ادبی و زبانی" : "Literary & Language"}</span>
                </span>
                <span className="model-card-badge">{isFa ? "فرهنگستان" : "Academy"}</span>
              </div>
              <h3 className="model-card-name">{isFa ? "مارال (Maral 7B)" : "Maral 7B (Literary)"}</h3>
              <p className="model-card-desc">
                {isFa
                  ? "متخصص در واژگان اصیل پارسی، ویراستاری دقیق ادبی، شعر معاصر و نگارش متون خلاقانه فارسی."
                  : "Specialized in authentic Persian vocabulary, literary editing, contemporary poetry, and creative Persian texts."}
              </p>
            </div>

            <div className="home-model-card">
              <div className="model-card-header">
                <span className="model-card-tag" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Flash size="16" variant="Bulk" />
                  <span>{isFa ? "چابک و روزمره" : "Fast & Daily"}</span>
                </span>
                <span className="model-card-badge">TensorRT-LLM</span>
              </div>
              <h3 className="model-card-name">{isFa ? "آوا (Ava AI)" : "Ava AI (Compact)"}</h3>
              <p className="model-card-desc">
                {isFa
                  ? "موتور سبک و پرسرعت برای پاسخ‌دهی بلادرنگ، خلاصه‌سازی اسناد طولانی و ترجمه متون."
                  : "Lightweight and fast engine for real-time answers, document summarization, and quick multi-language translations."}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <p>
          {isFa
            ? "© ۱۴۰۳ سامانه هوش مصنوعی پارسی (ChatAiBase) - طراحی‌شده با Next.js و استانداردهای بومی"
            : "© 2025 ChatAiBase (Persian AI Platform) - Built with Next.js, i18n & Modern Standards"}
        </p>
      </footer>
    </div>
  );
}
