"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import { useAuthStore } from "@/features/auth/authStore";

export function MobileTabBar() {
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");
  const toggleSidebar = useChatStore((state) => state.toggleSidebar);
  const createNewConversation = useChatStore((state) => state.createNewConversation);
  const { isAuthenticated, user } = useAuthStore();

  const isChat = pathname === "/chat" || pathname === "/";
  const isAdmin = pathname.startsWith("/admin");
  const isLogin = pathname.startsWith("/login");

  return (
    <nav className="mobile-app-tabbar" aria-label="Mobile Navigation TabBar" dir={isFa ? "rtl" : "ltr"}>
      {/* Tab 1: Chat / New Chat */}
      <Link
        href="/chat"
        onClick={() => {
          if (isChat) createNewConversation();
        }}
        className={`tabbar-item ${isChat ? "active" : ""}`}
      >
        <div className="tabbar-icon-wrap">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <span className="tabbar-label">{isFa ? "گفتگو" : "Chat"}</span>
      </Link>

      {/* Tab 2: Models / History Drawer */}
      <button
        type="button"
        onClick={toggleSidebar}
        className="tabbar-item"
        aria-label="Toggle AI Models and History"
      >
        <div className="tabbar-icon-wrap">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
          </svg>
        </div>
        <span className="tabbar-label">{isFa ? "مدل‌ها" : "Models"}</span>
      </button>

      {/* Central Highlight: AI Emblem Image Tab */}
      <Link
        href="/chat"
        className="tabbar-center-emblem"
        title="ChatAiBase AI Assistant"
      >
        <div className="tabbar-emblem-glow">
          <img
            src="/tabbar-icon.png"
            alt="ChatAiBase AI"
            width={48}
            height={48}
            className="tabbar-logo-img"
          />
        </div>
      </Link>

      {/* Tab 4: Admin Panel */}
      <Link
        href="/admin"
        className={`tabbar-item ${isAdmin ? "active" : ""}`}
      >
        <div className="tabbar-icon-wrap">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        </div>
        <span className="tabbar-label">{isFa ? "ادمین" : "Admin"}</span>
      </Link>

      {/* Tab 5: Profile / Auth */}
      {isAuthenticated && user ? (
        <Link
          href="/login"
          className="tabbar-item"
        >
          <div className="tabbar-avatar-badge">
            {user.name.slice(0, 1)}
          </div>
          <span className="tabbar-label">{isFa ? "حساب من" : "Profile"}</span>
        </Link>
      ) : (
        <Link
          href="/login"
          className={`tabbar-item ${isLogin ? "active" : ""}`}
        >
          <div className="tabbar-icon-wrap">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <span className="tabbar-label">{isFa ? "ورود" : "Login"}</span>
        </Link>
      )}
    </nav>
  );
}
