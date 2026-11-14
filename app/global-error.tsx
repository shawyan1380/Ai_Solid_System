"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global Error caught by app/global-error.tsx:", error);
  }, [error]);

  return (
    <html lang="fa" dir="rtl" data-theme="dark">
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#09090b",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            maxWidth: "480px",
            padding: "32px",
            background: "#121216",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6)",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              margin: "0 auto 18px",
              borderRadius: "50%",
              background: "rgba(239, 68, 68, 0.15)",
              color: "#ef4444",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
            }}
          >
            ⚠️
          </div>

          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "10px" }}>
            خطای غیرمنتظره سیستمی
          </h2>

          <p style={{ fontSize: "14px", color: "#94a3b8", lineHeight: 1.6, marginBottom: "24px" }}>
            سامانه با خطای بارگذاری مواجه شد. برای بازسازی وضعیت روی تلاش مجدد کلیک کنید.
          </p>

          <button
            type="button"
            onClick={() => reset()}
            style={{
              background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)",
              color: "#ffffff",
              border: "none",
              padding: "10px 24px",
              borderRadius: "10px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            تلاش مجدد
          </button>
        </div>
      </body>
    </html>
  );
}
