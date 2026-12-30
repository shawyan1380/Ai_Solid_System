"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Danger, Refresh, Messages1 } from "iconsax-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  const { i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");

  useEffect(() => {
    // Log error to monitoring if needed
    console.error("App Error caught by app/error.tsx:", error);
  }, [error]);

  return (
    <div className="error-fallback-container" dir={isFa ? "rtl" : "ltr"}>
      <div style={{ position: "absolute", top: 20, right: isFa ? 20 : "auto", left: isFa ? "auto" : 20 }}>
        <LanguageSwitcher />
      </div>
      <div className="error-fallback-card">
        <div className="error-icon-orb">
          <Danger size="36" color="#ef4444" variant="Bulk" />
        </div>

        <h2 className="error-title">
          {isFa ? "متأسفانه مشکلی در بارگذاری رخ داد" : "Something went wrong"}
        </h2>
        <p className="error-description">
          {isFa
            ? "خطایی در پردازش درخواست ایجاد شد. لطفاً دوباره تلاش کنید یا به صفحه چت بازگردید."
            : "An unexpected error occurred while processing your request. Please try again or return to chat."}
        </p>

        {error.message && (
          <div className="error-details-box">
            <code>{error.message}</code>
          </div>
        )}

        <div className="error-actions-row">
          <button
            type="button"
            className="error-primary-btn"
            onClick={() => reset()}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", justifyContent: "center" }}
          >
            <Refresh size="18" variant="Bold" />
            <span>{isFa ? "تلاش مجدد" : "Try Again"}</span>
          </button>

          <Link
            href="/chat"
            className="error-secondary-btn"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", justifyContent: "center" }}
          >
            <Messages1 size="18" variant="Bold" />
            <span>{isFa ? "بازگشت به چت هوشمند" : "Return to Chat"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
