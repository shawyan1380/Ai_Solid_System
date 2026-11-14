"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/authStore";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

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
              <span className="home-brand-title">هوش مصنوعی پارسی</span>
              <span className="home-brand-subtitle">ChatAiBase</span>
            </div>
          </Link>

          <div className="home-nav-actions">
            <LanguageSwitcher />

            {mounted && isAuthenticated ? (
              <div className="home-user-pill">
                <span className="user-avatar-icon">👤</span>
                <span className="user-name-text">{user?.name || "کاربر گرامی"}</span>
                <button
                  type="button"
                  onClick={logout}
                  className="home-logout-btn"
                  title="خروج از حساب"
                >
                  خروج
                </button>
              </div>
            ) : (
              <Link href="/login?redirect=/chat" className="home-nav-login-btn">
                ورود / ثبت‌نام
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>{t("common:startChat", "ورود به گفتگوی هوشمند")}</span>
            </Link>

            {mounted && !isAuthenticated ? (
              <Link href="/login?redirect=/chat" className="home-cta-secondary-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
                <span>احراز هویت و لاگین (OTP / رمز)</span>
              </Link>
            ) : (
              <Link href="/admin" className="home-cta-secondary-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                <span>پنل مدیریت سیستم (ادمین)</span>
              </Link>
            )}
          </div>

          <div className="home-auth-notice">
            <span className="notice-icon">🔒</span>
            <span>
              {mounted && isAuthenticated
                ? `ورود با حساب «${user?.name}» انجام شده است. آماده گفتگو در محیط چت هستید.`
                : "برای ورود به محیط چت، ابتدا احراز هویت سریع از طریق پیامک (OTP) یا رمز عبور انجام می‌شود."}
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
                <span className="model-card-tag tag-code">کدنویسی و فنی</span>
                <span className="model-card-badge">Codestral Engine</span>
              </div>
              <h3 className="model-card-name">سینا (Sina AI)</h3>
              <p className="model-card-desc">
                مهندس ارشد نرم‌افزار؛ متخصص در تولید کدهای کامل، معماری تمیز Next.js، ری‌اکت، پایتون و دیباگ هوشمند.
              </p>
            </div>

            <div className="home-model-card">
              <div className="model-card-header">
                <span className="model-card-tag">مدل جامع</span>
                <span className="model-card-badge">vLLM Cluster</span>
              </div>
              <h3 className="model-card-name">درنا ۳ (Dorna 3)</h3>
              <p className="model-card-desc">
                دستیار پیشرفته زبان فارسی برای نامه‌نگاری رسمی، پاسخ به پرسش‌های عمومی، تحلیل اداری و استدلال علمی.
              </p>
            </div>

            <div className="home-model-card">
              <div className="model-card-header">
                <span className="model-card-tag">ادبی و زبانی</span>
                <span className="model-card-badge">فرهنگستان</span>
              </div>
              <h3 className="model-card-name">مارال (Maral 7B)</h3>
              <p className="model-card-desc">
                متخصص در واژگان اصیل پارسی، ویراستاری دقیق ادبی، شعر معاصر و نگارش متون خلاقانه فارسی.
              </p>
            </div>

            <div className="home-model-card">
              <div className="model-card-header">
                <span className="model-card-tag">چابک و روزمره</span>
                <span className="model-card-badge">TensorRT-LLM</span>
              </div>
              <h3 className="model-card-name">آوا (Ava AI)</h3>
              <p className="model-card-desc">
                موتور سبک و پرسرعت برای پاسخ‌دهی بلادرنگ، خلاصه‌سازی اسناد طولانی و ترجمه متون.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <p>© ۱۴۰۳ سامانه هوش مصنوعی پارسی (ChatAiBase) - طراحی‌شده با Next.js و استانداردهای بومی</p>
      </footer>
    </div>
  );
}
