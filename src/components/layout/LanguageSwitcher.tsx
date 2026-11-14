"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language || "fa";

  useEffect(() => {
    if (typeof document !== "undefined") {
      const isFa = currentLang.startsWith("fa");
      document.documentElement.setAttribute("dir", isFa ? "rtl" : "ltr");
      document.documentElement.setAttribute("lang", isFa ? "fa" : "en");
    }
  }, [currentLang]);

  const switchLanguage = (locale: string) => {
    i18n.changeLanguage(locale);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("dir", locale === "fa" ? "rtl" : "ltr");
      document.documentElement.setAttribute("lang", locale);
    }
  };

  return (
    <div className="language-switcher" role="group" aria-label="Language selector">
      <button
        type="button"
        className={`lang-btn ${currentLang === "fa" ? "active" : ""}`}
        onClick={() => switchLanguage("fa")}
      >
        فارسی
      </button>
      <button
        type="button"
        className={`lang-btn ${currentLang === "en" ? "active" : ""}`}
        onClick={() => switchLanguage("en")}
      >
        EN
      </button>
    </div>
  );
}
