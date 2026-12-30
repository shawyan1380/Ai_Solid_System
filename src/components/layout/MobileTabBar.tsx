"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import { useAuthStore } from "@/features/auth/authStore";
import { Messages1, Discover, Setting2, User } from "iconsax-react";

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
          <Messages1 size="22" color="currentColor" variant={isChat ? "Bold" : "Linear"} />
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
          <Discover size="22" color="currentColor" variant="Linear" />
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
          <Setting2 size="22" color="currentColor" variant={isAdmin ? "Bold" : "Linear"} />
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
            <User size="22" color="currentColor" variant={isLogin ? "Bold" : "Linear"} />
          </div>
          <span className="tabbar-label">{isFa ? "ورود" : "Login"}</span>
        </Link>
      )}
    </nav>
  );
}
