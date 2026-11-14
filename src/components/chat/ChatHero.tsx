"use client";

import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import { useAuthStore } from "@/features/auth/authStore";
import { TaskSquare, Global, Gallery } from "iconsax-react";

export function ChatHero() {
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");
  const addMessage = useChatStore((state) => state.addMessage);
  const simulateAssistantReply = useChatStore((state) => state.simulateAssistantReply);
  const isTyping = useChatStore((state) => state.isTyping);
  const user = useAuthStore((state) => state.user);

  const userName = user?.name || (isFa ? "کاربر گرامی" : "John");

  const dribbbleCards = [
    {
      id: "automation",
      title: isFa ? "اتوماسیون وظایف" : "Task Automation",
      subtitle: isFa
        ? "خودکارسازی کارهای روزمره مانند زمان‌بندی و یادآوری‌ها."
        : "Automates tasks like scheduling and reminders.",
      prompt: isFa
        ? "یک سیستم اتوماسیون وظایف و برنامه‌ریزی زمان‌بندی هفتگی هوشمند برای من طراحی کن."
        : "Create an automated task schedule and reminder system for my weekly workflow.",
      icon: <TaskSquare size="22" color="#818cf8" variant="Linear" />,
    },
    {
      id: "multi-language",
      title: isFa ? "پشتیبانی چندزبانه" : "Multi Language Support",
      subtitle: isFa
        ? "مکالمه و ترجمه روان و دقیق به زبان‌های گوناگون دنیا."
        : "Communicates fluently in various languages.",
      prompt: isFa
        ? "یک متن خوش‌آمدگویی رسمی شرکتی را همزمان به زبان‌های فارسی، انگلیسی و عربی بنویس."
        : "Help me translate a formal welcome message into Persian, English, and French.",
      icon: <Global size="22" color="#6366f1" variant="Linear" />,
    },
    {
      id: "image-gen",
      title: isFa ? "تولید تصویر و هنر" : "Image Generation",
      subtitle: isFa
        ? "خلق تصاویر باکیفیت و اختصاصی بر پایه پرامپت شما."
        : "Create Custom images based on user prompts.",
      prompt: isFa
        ? "یک تصویر فوق‌العاده باکیفیت و سینمایی از یک کره شیشه‌ای هولوگرافیک در فضا بساز."
        : "Generate a high-detail cinematic 3D render of an iridescent holographic sphere in space.",
      icon: <Gallery size="22" color="#c084fc" variant="Linear" />,
    },
  ];

  const handleCardClick = (promptText: string) => {
    if (isTyping) return;
    const userMsg = {
      id: "user-" + Date.now(),
      author: t("common:user"),
      role: "user" as const,
      text: promptText,
      createdAt: new Date().toISOString(),
    };
    addMessage(userMsg);
    simulateAssistantReply(promptText, i18n.language || "fa");
  };

  return (
    <section className="dribbble-chat-hero" aria-label="Welcome screen" dir={isFa ? "rtl" : "ltr"}>
      {/* 3D Iridescent Holographic Orb */}
      <div className="hero-orb-wrapper">
        <div className="hero-orb-aura"></div>
        <img
          src="/ai-orb.jpg"
          alt="AI Holographic Orb"
          className="hero-orb-element"
          width={130}
          height={130}
        />
        <div className="hero-orb-reflection"></div>
      </div>

      {/* Welcome Headings */}
      <div className="hero-headings-block">
        <h2 className="hero-welcome-name">
          {isFa ? `خوش آمدید، ${userName}.` : `Welcome Back ${userName}.`}
        </h2>
        <h3 className="hero-welcome-query">
          {isFa ? "امروز چگونه می‌توانم کمکتان کنم؟" : "How Can I Help You Today?"}
        </h3>
      </div>

      {/* 3 Dribbble Featured Cards */}
      <div className="dribbble-cards-row">
        {dribbbleCards.map((card) => (
          <button
            key={card.id}
            type="button"
            className="dribbble-prompt-card"
            onClick={() => handleCardClick(card.prompt)}
            disabled={isTyping}
          >
            <div className="card-top-header">
              <span className="card-glyph-icon">{card.icon}</span>
              <span className="card-headline">{card.title}</span>
            </div>
            <p className="card-summary">{card.subtitle}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

