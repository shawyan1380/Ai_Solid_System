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
} from "iconsax-react";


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
                      <span className="sub-title">{conv.title}</span>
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
                {user?.plan ? `پلن ${user.plan}` : isFa ? "پلن رایگان" : "Free Plan"}
              </span>
            </div>
          </div>

          <Link href="/admin" className="user-settings-btn" title="تنظیمات و پنل ادمین">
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
                  {activeModal === "wallet" && "💳"}
                  {activeModal === "plans" && "⚡"}
                  {activeModal === "payment" && "📜"}
                  {activeModal === "explore" && "🪐"}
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
                      <span className="pack-tokens">۱۵۰,۰۰۰ توکن</span>
                      <strong className="pack-price">۵۰,۰۰۰ ت</strong>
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
                      <span className="pack-tokens">۳۵۰,۰۰۰ توکن</span>
                      <strong className="pack-price">۱۰۰,۰۰۰ ت</strong>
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
                      <span className="pack-tokens">۱,۰۰۰,۰۰۰ توکن</span>
                      <strong className="pack-price">۲۵۰,۰۰۰ ت</strong>
                    </button>
                  </div>
                </div>

                <div className="modal-action-buttons">
                  <Link href="/admin" className="primary-gradient-btn" onClick={() => setActiveModal(null)}>
                    <span>{isFa ? "شارژ مستقیم با درگاه پرداخت شاپرک / زرین‌پال" : "Online Payment with ZarinPal Gateway"}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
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
                      <span className="plan-title">{isFa ? "پایه / رایگان" : "Free Plan"}</span>
                      <p className="plan-sub">{isFa ? "مناسب تست و پرسش‌های روزمره" : "For personal test queries"}</p>
                    </div>
                    <div className="plan-price-block">
                      <strong className="plan-price">{isFa ? "۰" : "$0"}</strong>
                      <span className="plan-cycle">{isFa ? "تومان / ماه" : "/month"}</span>
                    </div>
                    <ul className="plan-specs">
                      <li><span className="check-mark">✓</span> ۵۰,۰۰۰ توکن ماهانه</li>
                      <li><span className="check-mark">✓</span> دسترسی به مدل درنا ۳ سبک</li>
                      <li><span className="check-mark">✓</span> سرعت پاسخگویی استاندارد</li>
                      <li className="spec-disabled">✕ بدون استدلال و تفکر عمیق</li>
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
                      <span className="plan-title">{isFa ? "حرفه‌ای (Pro)" : "Pro Plan"}</span>
                      <p className="plan-sub">{isFa ? "برای پژوهشگران، توسعه‌دهندگان و کاربران فعال" : "For researchers & power users"}</p>
                    </div>
                    <div className="plan-price-block">
                      <strong className="plan-price">{isFa ? "۲۹۰,۰۰۰" : "$9.99"}</strong>
                      <span className="plan-cycle">{isFa ? "تومان / ماه" : "/month"}</span>
                    </div>
                    <ul className="plan-specs">
                      <li><span className="check-mark">✓</span> <strong>۱,۰۰۰,۰۰۰ توکن محاسباتی</strong></li>
                      <li><span className="check-mark">✓</span> دسترسی به تمامی مدل‌های پیشرفته (سینا، دیپ‌سیک)</li>
                      <li><span className="check-mark">✓</span> اولویت بالای استنتاج با تاخیر کم</li>
                      <li><span className="check-mark">✓</span> پشتیبانی از جستجوی زنده وب (RAG)</li>
                      <li><span className="check-mark">✓</span> تولید تصویر نامحدود با پرامپت</li>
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
                      <span className="plan-title">{isFa ? "سازمانی (Enterprise)" : "Enterprise"}</span>
                      <p className="plan-sub">{isFa ? "برای تیم‌ها، شرکت‌ها و سامانه‌های پرترافیک" : "For teams and high traffic systems"}</p>
                    </div>
                    <div className="plan-price-block">
                      <strong className="plan-price">{isFa ? "۹۸۰,۰۰۰" : "$29.99"}</strong>
                      <span className="plan-cycle">{isFa ? "تومان / ماه" : "/month"}</span>
                    </div>
                    <ul className="plan-specs">
                      <li><span className="check-mark">✓</span> ۵,۰۰۰,۰۰۰ توکن ماهانه اختصاصی</li>
                      <li><span className="check-mark">✓</span> دسترسی به API اختصاصی با سوئیچ سریع</li>
                      <li><span className="check-mark">✓</span> پشتیبانی VIP و قرارداد تضمین سطح خدمات (SLA)</li>
                      <li><span className="check-mark">✓</span> اتصال به پایگاه داده و RAG اختصاصی</li>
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
                      <div className="tx-gateway-icon">🏦</div>
                      <div>
                        <strong className="tx-gateway-name">درگاه زرین‌پال (ZarinPal)</strong>
                        <div className="tx-meta-row">
                          <span className="tx-date">۱۴۰۳/۰۸/۲۴ - ۱۱:۳۵</span>
                          <span className="tx-ref">کد پیگیری: ۱۴۰۳۰۸۲۴۹۹۱۲۰</span>
                        </div>
                      </div>
                    </div>
                    <div className="tx-item-right">
                      <span className="tx-amount-success">+ ۲۹۰,۰۰۰ تومان</span>
                      <span className="tx-status-badge success">{isFa ? "موفق" : "Success"}</span>
                    </div>
                  </div>

                  <div className="tx-row-item">
                    <div className="tx-item-left">
                      <div className="tx-gateway-icon">💳</div>
                      <div>
                        <strong className="tx-gateway-name">درگاه سداد (بانک ملی)</strong>
                        <div className="tx-meta-row">
                          <span className="tx-date">۱۴۰۳/۰۸/۱۰ - ۰۹:۱۵</span>
                          <span className="tx-ref">کد پیگیری: ۱۴۰۳۰۸۱۰۴۴۲۳۱</span>
                        </div>
                      </div>
                    </div>
                    <div className="tx-item-right">
                      <span className="tx-amount-success">+ ۱۵۰,۰۰۰ تومان</span>
                      <span className="tx-status-badge success">{isFa ? "موفق" : "Success"}</span>
                    </div>
                  </div>

                  <div className="tx-row-item">
                    <div className="tx-item-left">
                      <div className="tx-gateway-icon">🏦</div>
                      <div>
                        <strong className="tx-gateway-name">به‌پرداخت ملت</strong>
                        <div className="tx-meta-row">
                          <span className="tx-date">۱۴۰۳/۰۷/۲۸ - ۱۶:۴۰</span>
                          <span className="tx-ref">کد پیگیری: ۱۴۰۳۰۷۲۸۸۱۷۰</span>
                        </div>
                      </div>
                    </div>
                    <div className="tx-item-right">
                      <span className="tx-amount-success">+ ۲۹۰,۰۰۰ تومان</span>
                      <span className="tx-status-badge success">{isFa ? "موفق" : "Success"}</span>
                    </div>
                  </div>

                  <div className="tx-row-item">
                    <div className="tx-item-left">
                      <div className="tx-gateway-icon error-icon">⚠️</div>
                      <div>
                        <strong className="tx-gateway-name">درگاه زرین‌پال (انصراف کاربر)</strong>
                        <div className="tx-meta-row">
                          <span className="tx-date">۱۴۰۳/۰۷/۱۵ - ۲۰:۱۰</span>
                          <span className="tx-ref">کد خطا: تراکنش ناتمام</span>
                        </div>
                      </div>
                    </div>
                    <div className="tx-item-right">
                      <span className="tx-amount-failed">۱۰۰,۰۰۰ تومان</span>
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
                            <span className="model-brand-indicator">✦</span>
                            <strong className="model-title-text">{m.name}</strong>
                          </div>
                          <span className="explore-tag">{m.tag}</span>
                        </div>

                        <p className="explore-desc">{m.systemPrompt.slice(0, 115)}...</p>

                        <div className="explore-specs-row">
                          <span className="spec-chip">
                            <strong>ارائه‌دهنده:</strong> {m.provider}
                          </span>
                          <span className="spec-chip">
                            <strong>میانگین تاخیر:</strong> {m.avgLatencyMs}ms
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

