"use client";

import { useEffect } from "react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error to monitoring if needed
    console.error("App Error caught by app/error.tsx:", error);
  }, [error]);

  return (
    <div className="error-fallback-container" dir="rtl">
      <div className="error-fallback-card">
        <div className="error-icon-orb">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h2 className="error-title">متأسفانه مشکلی در بارگذاری رخ داد</h2>
        <p className="error-description">
          خطایی در پردازش درخواست ایجاد شد. لطفاً دوباره تلاش کنید یا به صفحه چت بازگردید.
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
          >
            تلاش مجدد
          </button>

          <Link href="/chat" className="error-secondary-btn">
            بازگشت به چت هوشمند
          </Link>
        </div>
      </div>
    </div>
  );
}
