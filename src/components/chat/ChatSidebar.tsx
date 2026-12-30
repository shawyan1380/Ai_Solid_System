"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import { useAuthStore } from "@/features/auth/authStore";
import { useModelsStore } from "@/features/models/modelsStore";
import {
  CloseCircle,
  SearchNormal1,
  Home2,
  Messages1,
  Clock,
  Discover,
  Wallet2,
  ReceiptItem,
  Crown,
  Setting2,
  Trash,
  Add,
  Flash,
  TickCircle,
  Cup,
  Diamonds,
  Card,
  Bank,
  Danger,
  ArrowLeft2,
  ArrowRight2,
  Cpu,
} from "iconsax-react";

interface ModelInfoLike {
  id: string;
  tag: string;
  provider: string;
  systemPrompt: string;
}

const getLocalizedModelTag = (m: ModelInfoLike, isFa: boolean) => {
  if (isFa) return m.tag;
  if (m.id === "sina-ai") return "Senior Coder";
  if (m.id === "dorna-3") return "General & Engineering";
  if (m.id === "ava-ai") return "Fast Daily Assistant";
  if (m.id === "maral-7b") return "Creative Persian LLM";
  return m.tag;
};

const getLocalizedModelProvider = (m: ModelInfoLike, isFa: boolean) => {
  if (isFa) return m.provider;
  if (m.id === "sina-ai") return "Specialized Coding Engine (Codestral & DeepSeek)";
  if (m.id === "dorna-3") return "AI Cloud Computing Base";
  if (m.id === "ava-ai") return "TensorRT-LLM Lightweight Node";
  if (m.id === "maral-7b") return "Mistral 7B Fine-Tuned Engine";
  return m.provider;
};

const getLocalizedModelDesc = (m: ModelInfoLike, isFa: boolean) => {
  if (isFa) return m.systemPrompt.slice(0, 115) + "...";
  if (m.id === "sina-ai") return "Senior full-stack software engineer and systems architect specializing in high-performance TypeScript, Next.js, and clean code.";
  if (m.id === "dorna-3") return "Comprehensive Persian intelligence assistant delivering technical analysis, scientific accuracy, and well-structured responses.";
  if (m.id === "ava-ai") return "Ultra-fast daily assistant optimized for text summarization, drafting, and real-time translation.";
  if (m.id === "maral-7b") return "Fine-tuned Persian LLM based on Mistral 7B architecture with creative writing and cultural fluency.";
  return m.systemPrompt.slice(0, 115) + "...";
};

export function ChatSidebar() {
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");
  const allModels = useModelsStore((state) => state.models);
  const enabledModels = allModels.filter((m) => m.enabled);
  const conversations = useChatStore((state) => state.conversations);
  const activeConversationId = useChatStore((state) => state.activeConversationId);
  const createNewConversation = useChatStore((state) => state.createNewConversation);
  const selectConversation = useChatStore((state) => state.selectConversation);
  const deleteConversation = useChatStore((state) => state.deleteConversation);
  const sidebarOpen = useChatStore((state) => state.sidebarOpen);
  const setSidebarOpen = useChatStore((state) => state.setSidebarOpen);
  const searchQuery = useChatStore((state) => state.searchQuery);
  const setSearchQuery = useChatStore((state) => state.setSearchQuery);
  const activeModel = useChatStore((state) => state.activeModel);
  const setActiveModel = useChatStore((state) => state.setActiveModel);
  const { user, isAuthenticated, logout } = useAuthStore();

  const [activeModal, setActiveModal] = useState<"wallet" | "payment" | "plans" | "explore" | null>(null);
  const [showHistoryAccordion, setShowHistoryAccordion] = useState(false);

  const filteredConversations = conversations.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`dribbble-sidebar ${sidebarOpen ? "sidebar-open" : ""}`} dir={isFa ? "rtl" : "ltr"}>
        {/* Brand Header */}
        <div className="dribbble-sidebar-header">
          <Link href="/chat" className="dribbble-brand-link">
            <div className="solid-ai-logo-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="5" width="4.5" height="15" rx="2.2" fill="#818cf8" transform="rotate(-15 2 5)" />
                <rect x="9.5" y="5" width="4.5" height="15" rx="2.2" fill="#6366f1" transform="rotate(-15 9.5 5)" />
                <rect x="17" y="5" width="4.5" height="15" rx="2.2" fill="#c084fc" transform="rotate(-15 17 5)" />
              </svg>
            </div>
            <div className="solid-brand-text">
              <span className="brand-name">Solid</span>
              <span className="brand-ai">AI</span>
            </div>
          </Link>

          <button
            type="button"
            className="mobile-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <CloseCircle size="20" color="currentColor" variant="Linear" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="dribbble-search-box">
          <SearchNormal1 size="15" color="currentColor" variant="Linear" />
          <input
            type="text"
            className="dribbble-search-input"
            placeholder={isFa ? "جستجو..." : "Search here..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchQuery("")}
            >
              ×
            </button>
          )}
        </div>

        {/* Navigation Menu List */}
        <nav className="dribbble-nav-menu" aria-label="Sidebar Menu">
          {/* Home */}
          <Link href="/" className="dribbble-nav-item">
            <Home2 size="18" color="currentColor" variant="Linear" />
            <span>{isFa ? "خانه" : "Home"}</span>
          </Link>

          {/* Chat (Active) */}
          <button
            type="button"
            className="dribbble-nav-item active-gradient"
            onClick={() => createNewConversation()}
          >
            <Messages1 size="18" color="currentColor" variant="Linear" />
            <span>{isFa ? "چت هوشمند" : "Chat"}</span>
            <Add size="16" color="currentColor" className="plus-chat-icon" />
          </button>

          {/* History Accordion Toggle */}
          <button
            type="button"
            className={`dribbble-nav-item ${showHistoryAccordion ? "active-sub" : ""}`}
            onClick={() => setShowHistoryAccordion(!showHistoryAccordion)}
          >
            <Clock size="18" color="currentColor" variant="Linear" />
            <span>{isFa ? "تاریخچه گفتگوها" : "History"}</span>
            <span className="history-badge-count">{conversations.length}</span>
          </button>

          {/* History Collapsible Submenu */}
          {showHistoryAccordion && (
            <div className="dribbble-history-sublist">
              {filteredConversations.length === 0 ? (
                <div className="empty-sublist">{isFa ? "گفتگویی وجود ندارد" : "No chats yet"}</div>
              ) : (
                filteredConversations.map((conv) => {
                  const isActive = conv.id === activeConversationId;
                  return (
                    <div
                      key={conv.id}
                      className={`history-sub-item ${isActive ? "current-active" : ""}`}
                      onClick={() => selectConversation(conv.id)}
                    >
                      <span className="sub-title">
                        {conv.title === "گفتگوی جدید" ? (isFa ? "گفتگوی جدید" : "New Chat") : conv.title}
                      </span>
                      <button
                        type="button"
                        className="sub-del-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteConversation(conv.id);
                        }}
                        title={t("common:deleteConversation")}
                      >
                        <Trash size="13" color="currentColor" variant="Linear" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Explore */}
          <button
            type="button"
            className="dribbble-nav-item"
            onClick={() => setActiveModal("explore")}
          >
            <Discover size="18" color="currentColor" variant="Linear" />
            <span>{isFa ? "کاوش مدل‌ها" : "Explore"}</span>
          </button>

          <div className="dribbble-nav-divider"></div>

          {/* Wallet */}
          <button
            type="button"
            className="dribbble-nav-item"
            onClick={() => setActiveModal("wallet")}
          >
            <Wallet2 size="18" color="currentColor" variant="Linear" />
            <span>{isFa ? "کیف پول" : "Wallet"}</span>
          </button>

          {/* Payment History */}
          <button
            type="button"
            className="dribbble-nav-item"
            onClick={() => setActiveModal("payment")}
          >
            <ReceiptItem size="18" color="currentColor" variant="Linear" />
            <span>{isFa ? "تاریخچه پرداخت" : "Payment History"}</span>
          </button>

          {/* Plans */}
          <button
            type="button"
            className="dribbble-nav-item"
            onClick={() => setActiveModal("plans")}
          >
            <Crown size="18" color="currentColor" variant="Linear" />
            <span>{isFa ? "پلن‌های اشتراک" : "Plans"}</span>
          </button>
        </nav>

        {/* Upgrade Promo Card */}
        <div className="dribbble-promo-card">
          <span className="promo-badge-tag">
            {isFa ? "۱۰٪ تخفیف هفته اول!" : "10% off for 1 week!"}
          </span>
          <p className="promo-text-body">
            {isFa
              ? "ارتقا دهید تا به تمام قابلیت‌ها و مدل‌ها دسترسی نامحدود داشته باشید."
              : "Upgrade to use all features unlimited."}
          </p>
          <button
            type="button"
            className="dribbble-promo-btn"
            onClick={() => setActiveModal("plans")}
          >
            {isFa ? "ارتقای حساب" : "Upgrade"}
          </button>
        </div>

        {/* User Profile Footer */}
        <div className="dribbble-user-footer">
          <div className="user-profile-left">
            <div className="user-avatar-wrap">
              <div className="user-avatar-circle">
                <span>{(user?.name || (isFa ? "کاربر" : "JG")).slice(0, 2)}</span>
              </div>
              <span className="user-status-dot online"></span>
            </div>
            <div className="user-text-info">
              <span className="user-display-name">
                {user?.name || (isFa ? "کاربر گرامی" : "John Green")}
              </span>
              <span className="user-role-label">
                {user?.plan ? (isFa ? `پلن ${user.plan}` : `${user.plan} Plan`) : isFa ? "پلن رایگان" : "Free Plan"}
              </span>
            </div>
          </div>

          <Link href="/admin" className="user-settings-btn" title={isFa ? "تنظیمات و پنل ادمین" : "Settings & Admin Panel"}>
            <Setting2 size="18" color="currentColor" variant="Linear" />
          </Link>
        </div>
      </aside>

      {/* Reusable Modals for Sidebar Menu (Wallet / Plans / Payment / Explore) */}
      {activeModal && (
        <div className="dribbble-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div
            className={`dribbble-modal-card ${activeModal === "plans" || activeModal === "explore" ? "modal-card-wide" : ""}`}
            onClick={(e) => e.stopPropagation()}
            dir={isFa ? "rtl" : "ltr"}
          >
            {/* Modal Header */}
            <div className="modal-top-bar">
              <div className="modal-title-lockup">
                <span className="modal-glyph-orb">
                  {activeModal === "wallet" && <Wallet2 size="22" color="#818cf8" variant="Bulk" />}
                  {activeModal === "plans" && <Crown size="22" color="#f59e0b" variant="Bulk" />}
                  {activeModal === "payment" && <ReceiptItem size="22" color="#10b981" variant="Bulk" />}
                  {activeModal === "explore" && <Discover size="22" color="#c084fc" variant="Bulk" />}
                </span>
                <div>
                  <h3 className="modal-heading">
                    {activeModal === "wallet" && (isFa ? "کیف پول و موجودی توکن" : "Wallet & Token Balance")}
                    {activeModal === "plans" && (isFa ? "پلن‌های اشتراک هوش مصنوعی" : "AI Subscription Plans")}
                    {activeModal === "payment" && (isFa ? "تاریخچه تراکنش‌های پرداخت" : "Payment Transactions")}
                    {activeModal === "explore" && (isFa ? "کاوش مدل‌های زبانی هوش مصنوعی" : "Explore AI Models")}
                  </h3>
                  <p className="modal-subheading">
                    {activeModal === "wallet" && (isFa ? "مدیریت اعتبار محاسباتی و شارژ آنلاین" : "Manage your AI compute tokens and recharge")}
                    {activeModal === "plans" && (isFa ? "پلن مناسب نیاز شخصی یا تیمی خود را انتخاب کنید" : "Choose the plan that fits your personal or team workflow")}
                    {activeModal === "payment" && (isFa ? "رسید و وضعیت تمامی تراکنش‌های درگاه شاپرک" : "Receipts and status of all Shaparak transactions")}
                    {activeModal === "explore" && (isFa ? "آشنایی با مدل‌های ایرانی و بین‌المللی و انتخاب مدل فعال" : "Discover native and global LLMs and select active model")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="modal-close-icon"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
              >
                <CloseCircle size="22" color="currentColor" variant="Linear" />
              </button>
            </div>

            {/* Modal Body: Wallet */}
            {activeModal === "wallet" && (
              <div className="modal-body-content">
                <div className="wallet-card-visual">
                  <div className="wallet-card-chip">
                    <span className="chip-gold"></span>
                    <span className="wallet-network-tag">SHAPARAK INTEGRATED</span>
                  </div>
                  <div className="wallet-balance-row">
                    <span className="balance-caption">{isFa ? "موجودی اعتبار فعال:" : "Active Token Balance:"}</span>
                    <strong className="wallet-balance-num">۵۴۰,۰۰۰ <span className="unit-text">{isFa ? "توکن" : "Tokens"}</span></strong>
                  </div>
                  <div className="wallet-footer-info">
                    <span>{isFa ? "ارزش تقریبی:" : "Est. Value:"} <strong>۱۸۰,۰۰۰ {isFa ? "تومان" : "IRT"}</strong></span>
                    <span className="wallet-user-id">{user?.name || (isFa ? "کاربر گرامی" : "Account")}</span>
                  </div>
                </div>

                <div className="wallet-quick-recharge-section">
                  <label className="section-small-label">{isFa ? "بسته‌های شارژ سریع با تخفیف:" : "Quick Recharge Packs:"}</label>
                  <div className="quick-recharge-grid">
                    <button
                      type="button"
                      className="recharge-pack-btn"
                      onClick={() => {
                        alert(isFa ? "در حال هدایت به درگاه امن زرین‌پال شاپرک برای مبلغ ۵۰,۰۰۰ تومان..." : "Redirecting to payment gateway for $5.00...");
                        setActiveModal(null);
                      }}
                    >
                      <span className="pack-tokens">{isFa ? "۱۵۰,۰۰۰ توکن" : "150,000 Tokens"}</span>
                      <strong className="pack-price">{isFa ? "۵۰,۰۰۰ ت" : "$5.00"}</strong>
                    </button>
                    <button
                      type="button"
                      className="recharge-pack-btn popular"
                      onClick={() => {
                        alert(isFa ? "در حال هدایت به درگاه امن زرین‌پال شاپرک برای مبلغ ۱۰۰,۰۰۰ تومان..." : "Redirecting to payment gateway for $10.00...");
                        setActiveModal(null);
                      }}
                    >
                      <span className="pack-discount-badge">{isFa ? "۱۰٪ هدیه" : "Bonus 10%"}</span>
                      <span className="pack-tokens">{isFa ? "۳۵۰,۰۰۰ توکن" : "350,000 Tokens"}</span>
                      <strong className="pack-price">{isFa ? "۱۰۰,۰۰۰ ت" : "$10.00"}</strong>
                    </button>
                    <button
                      type="button"
                      className="recharge-pack-btn"
                      onClick={() => {
                        alert(isFa ? "در حال هدایت به درگاه امن زرین‌پال شاپرک برای مبلغ ۲۵۰,۰۰۰ تومان..." : "Redirecting to payment gateway for $25.00...");
                        setActiveModal(null);
                      }}
                    >
                      <span className="pack-discount-badge">{isFa ? "۲۵٪ هدیه" : "Bonus 25%"}</span>
                      <span className="pack-tokens">{isFa ? "۱,۰۰۰,۰۰۰ توکن" : "1,000,000 Tokens"}</span>
                      <strong className="pack-price">{isFa ? "۲۵۰,۰۰۰ ت" : "$25.00"}</strong>
                    </button>
                  </div>
                </div>

                <div className="modal-action-buttons">
                  <Link href="/admin" className="primary-gradient-btn" onClick={() => setActiveModal(null)}>
                    <span>{isFa ? "شارژ مستقیم با درگاه پرداخت شاپرک / زرین‌پال" : "Online Payment with ZarinPal Gateway"}</span>
                    {isFa ? (
                      <ArrowLeft2 size="16" color="currentColor" variant="Linear" />
                    ) : (
                      <ArrowRight2 size="16" color="currentColor" variant="Linear" />
                    )}
                  </Link>
                </div>
              </div>
            )}

            {/* Modal Body: Plans */}
            {activeModal === "plans" && (
              <div className="modal-body-content">
                <div className="plans-grid">
                  {/* Plan 1: Free */}
                  <div className="plan-choice-card">
                    <div className="plan-card-header">
                      <div className="plan-badge-icon free">
                        <Cup size="24" color="#818cf8" variant="Bulk" />
                      </div>
                      <span className="plan-title">{isFa ? "پایه / رایگان" : "Free Plan"}</span>
                      <p className="plan-sub">{isFa ? "مناسب تست و پرسش‌های روزمره" : "For personal test queries"}</p>
                    </div>
                    <div className="plan-price-block">
                      <strong className="plan-price">{isFa ? "۰" : "$0"}</strong>
                      <span className="plan-cycle">{isFa ? "تومان / ماه" : "/month"}</span>
                    </div>
                    <ul className="plan-specs">
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "۵۰,۰۰۰ توکن ماهانه" : "50,000 monthly tokens"}</li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "دسترسی به مدل درنا ۳ سبک" : "Access to Dorna 3 Lite"}</li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "سرعت پاسخگویی استاندارد" : "Standard response latency"}</li>
                      <li className="spec-disabled"><CloseCircle size="16" color="#64748b" variant="Linear" /> {isFa ? "بدون استدلال و تفکر عمیق" : "No deep reasoning"}</li>
                    </ul>
                    <button type="button" className="plan-cta-btn current-plan-btn" disabled>
                      {isFa ? "پلن کنونی شما" : "Current Plan"}
                    </button>
                  </div>

                  {/* Plan 2: Pro (Featured) */}
                  <div className="plan-choice-card featured">
                    <div className="featured-ribbon">
                      <span>{isFa ? "محبوب‌ترین انتخاب" : "Most Popular"}</span>
                    </div>
                    <div className="plan-card-header">
                      <div className="plan-badge-icon pro">
                        <Crown size="24" color="#f59e0b" variant="Bulk" />
                      </div>
                      <span className="plan-title">{isFa ? "حرفه‌ای (Pro)" : "Pro Plan"}</span>
                      <p className="plan-sub">{isFa ? "برای پژوهشگران، توسعه‌دهندگان و کاربران فعال" : "For researchers & power users"}</p>
                    </div>
                    <div className="plan-price-block">
                      <strong className="plan-price">{isFa ? "۲۹۰,۰۰۰" : "$9.99"}</strong>
                      <span className="plan-cycle">{isFa ? "تومان / ماه" : "/month"}</span>
                    </div>
                    <ul className="plan-specs">
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> <strong>{isFa ? "۱,۰۰۰,۰۰۰ توکن محاسباتی" : "1,000,000 compute tokens"}</strong></li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "دسترسی به تمامی مدل‌های پیشرفته (سینا، دیپ‌سیک)" : "Access to all advanced models (Sina, Dorna 3)"}</li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "اولویت بالای استنتاج با تاخیر کم" : "High inference priority & low latency"}</li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "پشتیبانی از جستجوی زنده وب (RAG)" : "Live web search & RAG sources"}</li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "تولید تصویر نامحدود با پرامپت" : "Unlimited image generation prompts"}</li>
                    </ul>
                    <button
                      type="button"
                      className="plan-cta-btn upgrade-pro-btn"
                      onClick={() => {
                        alert(isFa ? "در حال اتصال به درگاه پرداخت برای فعال‌سازی پلن حرفه‌ای..." : "Proceeding to checkout for Pro Plan...");
                        setActiveModal(null);
                      }}
                    >
                      {isFa ? "ارتقا به پلن حرفه‌ای" : "Upgrade to Pro"}
                    </button>
                  </div>

                  {/* Plan 3: Enterprise */}
                  <div className="plan-choice-card">
                    <div className="plan-card-header">
                      <div className="plan-badge-icon enterprise">
                        <Diamonds size="24" color="#c084fc" variant="Bulk" />
                      </div>
                      <span className="plan-title">{isFa ? "سازمانی (Enterprise)" : "Enterprise"}</span>
                      <p className="plan-sub">{isFa ? "برای تیم‌ها، شرکت‌ها و سامانه‌های پرترافیک" : "For teams and high traffic systems"}</p>
                    </div>
                    <div className="plan-price-block">
                      <strong className="plan-price">{isFa ? "۹۸۰,۰۰۰" : "$29.99"}</strong>
                      <span className="plan-cycle">{isFa ? "تومان / ماه" : "/month"}</span>
                    </div>
                    <ul className="plan-specs">
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "۵,۰۰۰,۰۰۰ توکن ماهانه اختصاصی" : "5,000,000 dedicated monthly tokens"}</li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "دسترسی به API اختصاصی با سوئیچ سریع" : "Dedicated API endpoint with high throughput"}</li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "پشتیبانی VIP و قرارداد تضمین سطح خدمات (SLA)" : "VIP support & SLA agreement"}</li>
                      <li><TickCircle size="16" color="#10b981" variant="Bold" /> {isFa ? "اتصال به پایگاه داده و RAG اختصاصی" : "Custom database & private RAG"}</li>
                    </ul>
                    <button
                      type="button"
                      className="plan-cta-btn enterprise-btn"
                      onClick={() => {
                        alert(isFa ? "درخواست شما برای تیم پشتیبانی سازمانی ثبت شد." : "Enterprise request submitted.");
                        setActiveModal(null);
                      }}
                    >
                      {isFa ? "درخواست اشتراک سازمانی" : "Contact Sales"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Body: Payment */}
            {activeModal === "payment" && (
              <div className="modal-body-content">
                <div className="payment-summary-bar">
                  <div className="summary-stat">
                    <span className="stat-label">{isFa ? "کل تراکنش‌های ثبت‌شده:" : "Total Transactions:"}</span>
                    <strong>۴ {isFa ? "تراکنش" : "Records"}</strong>
                  </div>
                  <div className="summary-stat">
                    <span className="stat-label">{isFa ? "مجموع پرداختی موفق:" : "Total Successful Spend:"}</span>
                    <strong className="stat-green">۷۳۰,۰۰۰ {isFa ? "تومان" : "IRT"}</strong>
                  </div>
                </div>

                <div className="tx-list-sub">
                  <div className="tx-row-item">
                    <div className="tx-item-left">
                      <div className="tx-gateway-icon">
                        <Card size="20" color="#818cf8" variant="Bulk" />
                      </div>
                      <div>
                        <strong className="tx-gateway-name">{isFa ? "درگاه زرین‌پال (ZarinPal)" : "ZarinPal Gateway"}</strong>
                        <div className="tx-meta-row">
                          <span className="tx-date">{isFa ? "۱۴۰۳/۰۸/۲۴ - ۱۱:۳۵" : "2024/11/14 - 11:35"}</span>
                          <span className="tx-ref">{isFa ? "کد پیگیری: ۱۴۰۳۰۸۲۴۹۹۱۲۰" : "Ref: 1403082499120"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="tx-item-right">
                      <span className="tx-amount-success">{isFa ? "+ ۲۹۰,۰۰۰ تومان" : "+ $9.99"}</span>
                      <span className="tx-status-badge success">{isFa ? "موفق" : "Success"}</span>
                    </div>
                  </div>

                  <div className="tx-row-item">
                    <div className="tx-item-left">
                      <div className="tx-gateway-icon">
                        <Bank size="20" color="#3b82f6" variant="Bulk" />
                      </div>
                      <div>
                        <strong className="tx-gateway-name">{isFa ? "درگاه سداد (بانک ملی)" : "Sadad Gateway (Melli Bank)"}</strong>
                        <div className="tx-meta-row">
                          <span className="tx-date">{isFa ? "۱۴۰۳/۰۸/۱۰ - ۰۹:۱۵" : "2024/10/31 - 09:15"}</span>
                          <span className="tx-ref">{isFa ? "کد پیگیری: ۱۴۰۳۰۸۱۰۴۴۲۳۱" : "Ref: 1403081044231"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="tx-item-right">
                      <span className="tx-amount-success">{isFa ? "+ ۱۵۰,۰۰۰ تومان" : "+ $5.00"}</span>
                      <span className="tx-status-badge success">{isFa ? "موفق" : "Success"}</span>
                    </div>
                  </div>

                  <div className="tx-row-item">
                    <div className="tx-item-left">
                      <div className="tx-gateway-icon">
                        <Bank size="20" color="#10b981" variant="Bulk" />
                      </div>
                      <div>
                        <strong className="tx-gateway-name">{isFa ? "به‌پرداخت ملت" : "Behpardakht Mellat"}</strong>
                        <div className="tx-meta-row">
                          <span className="tx-date">{isFa ? "۱۴۰۳/۰۷/۲۸ - ۱۶:۴۰" : "2024/10/19 - 16:40"}</span>
                          <span className="tx-ref">{isFa ? "کد پیگیری: ۱۴۰۳۰۷۲۸۸۱۷۰" : "Ref: 140307288170"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="tx-item-right">
                      <span className="tx-amount-success">{isFa ? "+ ۲۹۰,۰۰۰ تومان" : "+ $9.99"}</span>
                      <span className="tx-status-badge success">{isFa ? "موفق" : "Success"}</span>
                    </div>
                  </div>

                  <div className="tx-row-item">
                    <div className="tx-item-left">
                      <div className="tx-gateway-icon error-icon">
                        <Danger size="20" color="#ef4444" variant="Bulk" />
                      </div>
                      <div>
                        <strong className="tx-gateway-name">{isFa ? "درگاه زرین‌پال (انصراف کاربر)" : "ZarinPal Gateway (User Cancelled)"}</strong>
                        <div className="tx-meta-row">
                          <span className="tx-date">{isFa ? "۱۴۰۳/۰۷/۱۵ - ۲۰:۱۰" : "2024/10/06 - 20:10"}</span>
                          <span className="tx-ref">{isFa ? "کد خطا: تراکنش ناتمام" : "Status: Incomplete Transaction"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="tx-item-right">
                      <span className="tx-amount-failed">{isFa ? "۱۰۰,۰۰۰ تومان" : "$3.50"}</span>
                      <span className="tx-status-badge failed">{isFa ? "ناموفق" : "Failed"}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Body: Explore */}
            {activeModal === "explore" && (
              <div className="modal-body-content">
                <div className="models-explore-grid">
                  {enabledModels.map((m) => {
                    const isCurrent = m.name === activeModel;
                    return (
                      <div key={m.id} className={`explore-model-card ${isCurrent ? "active-model-card" : ""}`}>
                        <div className="explore-card-top">
                          <div className="explore-header-title">
                            <span className="model-brand-indicator">
                              <Cpu size="16" color="#818cf8" variant="Bold" />
                            </span>
                            <strong className="model-title-text">{m.name}</strong>
                          </div>
                          <span className="explore-tag">{getLocalizedModelTag(m, isFa)}</span>
                        </div>

                        <p className="explore-desc">{getLocalizedModelDesc(m, isFa)}</p>

                        <div className="explore-specs-row">
                          <span className="spec-chip">
                            <strong>{isFa ? "ارائه‌دهنده:" : "Provider:"}</strong> {getLocalizedModelProvider(m, isFa)}
                          </span>
                          <span className="spec-chip">
                            <strong>{isFa ? "میانگین تاخیر:" : "Avg Latency:"}</strong> {m.avgLatencyMs}ms
                          </span>
                        </div>

                        <div className="explore-card-action">
                          {isCurrent ? (
                            <span className="model-selected-badge">
                              ✓ {isFa ? "مدل فعال گفتگو" : "Active Model"}
                            </span>
                          ) : (
                            <button
                              type="button"
                              className="select-model-btn"
                              onClick={() => {
                                setActiveModel(m.name);
                                alert(isFa ? `مدل هوش مصنوعی با موفقیت به «${m.name}» تغییر یافت.` : `Switched to ${m.name}`);
                                setActiveModal(null);
                              }}
                            >
                              {isFa ? "انتخاب و گفتگو با این مدل" : "Select & Chat"}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

