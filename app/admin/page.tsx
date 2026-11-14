"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useChatStore } from "@/features/chat/chatStore";
import { useModelsStore, ModelConfig } from "@/features/models/modelsStore";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { AppSelect } from "@/components/common/Select";

interface UserItem {
  id: string;
  name: string;
  contact: string;
  plan: "رایگان" | "حرفه‌ای (Pro)" | "سازمانی (Enterprise)";
  tokensUsed: number;
  tokenLimit: number;
  joinDate: string;
  status: "active" | "suspended";
}

interface TransactionItem {
  id: string;
  user: string;
  amountToman: number;
  gateway: "زرین‌پال (ZarinPal)" | "سداد (Sadad)" | "به‌پرداخت ملت";
  refId: string;
  date: string;
  status: "موفق" | "ناموفق";
}

interface LogEntry {
  id: string;
  timestamp: string;
  model: string;
  status: number;
  latencyMs: number;
  tokens: number;
  ip: string;
  level: "info" | "warn" | "error";
}

export default function AdminDashboardPage() {
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");
  const theme = useChatStore((state) => state.theme);
  const toggleTheme = useChatStore((state) => state.toggleTheme);

  const [activeTab, setActiveTab] = useState<
    "analytics" | "models" | "users" | "finance" | "settings" | "logs"
  >("analytics");

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Connected LLM Models Store
  const models = useModelsStore((state) => state.models);
  const toggleModelStore = useModelsStore((state) => state.toggleModel);
  const updateModelStore = useModelsStore((state) => state.updateModel);
  const addModelStore = useModelsStore((state) => state.addModel);
  const deleteModelStore = useModelsStore((state) => state.deleteModel);
  const resetToDefaults = useModelsStore((state) => state.resetToDefaults);
  const testPromptStore = useModelsStore((state) => state.testPrompt);

  // Selected model for editing
  const [editingModel, setEditingModel] = useState<ModelConfig | null>(models[0] || null);

  useEffect(() => {
    if (!editingModel && models.length > 0) {
      setEditingModel(models[0]);
    } else if (editingModel) {
      const match = models.find((m) => m.id === editingModel.id);
      if (match) setEditingModel(match);
      else if (models.length > 0) setEditingModel(models[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [models]);

  // Test Prompt Sandbox State
  const [showTestPromptModal, setShowTestPromptModal] = useState(false);
  const [testPromptInput, setTestPromptInput] = useState(
    "یک تابع اتصال به درگاه پرداخت شاپرک یا زرین‌پال به زبان تایپ‌اسکریپت بنویس."
  );
  const [testResult, setTestResult] = useState<{
    reply: string;
    latencyMs: number;
    tokens: number;
  } | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  // Users State
  const [userSearch, setUserSearch] = useState("");
  const [userPlanFilter, setUserPlanFilter] = useState<string>("all");
  const [userStatusFilter, setUserStatusFilter] = useState<string>("all");
  const [users, setUsers] = useState<UserItem[]>([
    {
      id: "usr-101",
      name: "علیرضا رضایی",
      contact: "09123456789",
      plan: "سازمانی (Enterprise)",
      tokensUsed: 485200,
      tokenLimit: 1000000,
      joinDate: "۱۴۰۳/۰۴/۱۵",
      status: "active",
    },
    {
      id: "usr-102",
      name: "مهسا احمدی",
      contact: "m.ahmadi@techcorp.ir",
      plan: "حرفه‌ای (Pro)",
      tokensUsed: 194300,
      tokenLimit: 300000,
      joinDate: "۱۴۰۳/۰۶/۰۲",
      status: "active",
    },
    {
      id: "usr-103",
      name: "امیرحسین باقری",
      contact: "09351112233",
      plan: "رایگان",
      tokensUsed: 49200,
      tokenLimit: 50000,
      joinDate: "۱۴۰۳/۰۷/۱۸",
      status: "active",
    },
    {
      id: "usr-104",
      name: "زهرا سعیدی",
      contact: "z.saeedi@startup.com",
      plan: "حرفه‌ای (Pro)",
      tokensUsed: 298000,
      tokenLimit: 300000,
      joinDate: "۱۴۰۳/۰۵/۱۰",
      status: "active",
    },
    {
      id: "usr-105",
      name: "محمد کاظمی (اکانت تست)",
      contact: "test_bot@relay.ir",
      plan: "رایگان",
      tokensUsed: 52000,
      tokenLimit: 50000,
      joinDate: "۱۴۰۳/۰۸/۰۱",
      status: "suspended",
    },
  ]);

  // Transactions State
  const [transactions] = useState<TransactionItem[]>([
    {
      id: "tx-9941",
      user: "علیرضا رضایی",
      amountToman: 980000,
      gateway: "زرین‌پال (ZarinPal)",
      refId: "1403082499120",
      date: "۱۴۰۳/۰۸/۲۴ - ۱۱:۳۵",
      status: "موفق",
    },
    {
      id: "tx-9940",
      user: "مهسا احمدی",
      amountToman: 290000,
      gateway: "زرین‌پال (ZarinPal)",
      refId: "1403082381249",
      date: "۱۴۰۳/۰۸/۲۳ - ۱۶:۴۰",
      status: "موفق",
    },
    {
      id: "tx-9939",
      user: "زهرا سعیدی",
      amountToman: 290000,
      gateway: "سداد (Sadad)",
      refId: "1403082210492",
      date: "۱۴۰۳/۰۸/۲۲ - ۰۹:۱۵",
      status: "موفق",
    },
    {
      id: "tx-9938",
      user: "امیرحسین باقری",
      amountToman: 150000,
      gateway: "به‌پرداخت ملت",
      refId: "1403082109841",
      date: "۱۴۰۳/۰۸/۲۱ - ۲۱:۰۵",
      status: "ناموفق",
    },
  ]);

  // Settings State
  const [settings, setSettings] = useState({
    zarinpalMerchant: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    sandboxMode: true,
    serverRegion: "دیتاسنتر داخلی (ابر آروان - تهران)",
    signalrHubUrl: "/hubs/chat",
    maxRequestsPerMin: 60,
    profanityFilter: true,
    enableWebSearchRag: true,
    streamTokens: true,
    logRetentionDays: 30,
    llmProvider: "free-live",
    customApiKey: "",
    customApiEndpoint: "https://api.openai.com/v1/chat/completions",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("admin_system_settings");
        if (raw) {
          const parsed = JSON.parse(raw);
          setSettings((prev) => ({ ...prev, ...parsed }));
        }
      } catch (err) {
        console.error("Failed to load admin settings:", err);
      }
    }
  }, []);

  // Logs State
  const [logs] = useState<LogEntry[]>([
    {
      id: "log-1",
      timestamp: "11:42:05",
      model: "درنا ۳ (Dorna 3)",
      status: 200,
      latencyMs: 312,
      tokens: 384,
      ip: "5.122.94.14 (همراه اول)",
      level: "info",
    },
    {
      id: "log-2",
      timestamp: "11:41:48",
      model: "سینا (Sina AI)",
      status: 200,
      latencyMs: 440,
      tokens: 812,
      ip: "2.188.42.9 (ایرانسل)",
      level: "info",
    },
    {
      id: "log-3",
      timestamp: "11:40:22",
      model: "دیپ‌سیک (DeepSeek R1)",
      status: 200,
      latencyMs: 680,
      tokens: 1250,
      ip: "185.143.232.10 (شاتل)",
      level: "info",
    },
    {
      id: "log-4",
      timestamp: "11:39:15",
      model: "آوا (Ava AI)",
      status: 429,
      latencyMs: 45,
      tokens: 0,
      ip: "91.99.102.55 (مخابرات)",
      level: "warn",
    },
    {
      id: "log-5",
      timestamp: "11:38:02",
      model: "مارال (Maral 7B)",
      status: 200,
      latencyMs: 290,
      tokens: 410,
      ip: "31.56.88.19 (رایتل)",
      level: "info",
    },
  ]);

  // New Model Modal
  const [showAddModelModal, setShowAddModelModal] = useState(false);
  const [newModelName, setNewModelName] = useState("");
  const [newModelProvider, setNewModelProvider] = useState("");
  const [newModelTag, setNewModelTag] = useState("مدل سفارشی");
  const [newModelSystemPrompt, setNewModelSystemPrompt] = useState(
    "شما یک مدل زبانی هوشمند و بومی هستید که به سوالات کاربران پاسخ می‌دهید."
  );
  const [newModelTemp, setNewModelTemp] = useState(0.7);
  const [newModelMaxTokens, setNewModelMaxTokens] = useState(4096);

  const handleToggleModel = (id: string) => {
    toggleModelStore(id);
    showToast(isFa ? "وضعیت فعال‌سازی مدل در چت به‌روزرسانی شد" : "Model status updated in chat");
  };

  const handleSaveModelConfig = () => {
    if (!editingModel) return;
    updateModelStore(editingModel.id, editingModel);
    showToast(
      isFa
        ? `تنظیمات دماسنج، پرامپت و توکن ${editingModel.name} ذخیره شد`
        : `Configuration for ${editingModel.name} saved successfully`
    );
  };

  const handleDeleteModel = (id: string, name: string) => {
    if (confirm(isFa ? `آیا از حذف مدل «${name}» اطمینان دارید؟` : `Delete model "${name}"?`)) {
      deleteModelStore(id);
      showToast(isFa ? `مدل ${name} حذف گردید` : `Model ${name} deleted`);
    }
  };

  const handleResetModels = () => {
    if (confirm(isFa ? "آیا مایل به بازنشانی تمام مدل‌ها به تنظیمات پیش‌فرض هستید؟" : "Reset all models to defaults?")) {
      resetToDefaults();
      showToast(isFa ? "تمام مدل‌ها به حالت پیش‌فرض بازگردانده شدند" : "Models reset to defaults");
    }
  };

  const handleRunTestPrompt = async () => {
    if (!editingModel || !testPromptInput.trim()) return;
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await testPromptStore(editingModel.id, testPromptInput.trim());
      setTestResult(res);
    } catch {
      showToast(isFa ? "خطا در ارزیابی استنتاج مدل" : "Inference evaluation error");
    } finally {
      setIsTesting(false);
    }
  };

  const handleToggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "suspended" : "active" }
          : u
      )
    );
    showToast("وضعیت حساب کاربر تغییر یافت");
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("admin_system_settings", JSON.stringify(settings));
        window.dispatchEvent(new Event("admin_settings_updated"));
      } catch (err) {
        console.error("Failed to persist settings:", err);
      }
    }
    showToast(isFa ? "تنظیمات هسته سیستم و درگاه پرداخت با موفقیت ذخیره گردید" : "Settings saved successfully");
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.contact.toLowerCase().includes(userSearch.toLowerCase());
    const matchesPlan =
      userPlanFilter === "all" ||
      (userPlanFilter === "free" && u.plan === "رایگان") ||
      (userPlanFilter === "pro" && u.plan.includes("Pro")) ||
      (userPlanFilter === "enterprise" && u.plan.includes("Enterprise"));
    const matchesStatus =
      userStatusFilter === "all" || u.status === userStatusFilter;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  return (
    <div className="admin-root" dir={isFa ? "rtl" : "ltr"}>
      {/* Top Notification Toast */}
      {toastMessage && (
        <div className="admin-floating-toast">
          <span>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Navbar */}
      <header className="admin-header">
        <div className="admin-header-brand">
          <div className="admin-brand-icon" style={{ overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
            <img
              src="/tabbar-icon.png"
              alt="ChatAiBase"
              width={40}
              height={40}
              style={{ borderRadius: "10px", objectFit: "cover", display: "block" }}
            />
          </div>
          <div>
            <h1 className="admin-brand-title">{t("common:admin.title")}</h1>
            <p className="admin-brand-subtitle">{t("common:admin.subtitle")}</p>
          </div>
        </div>

        <div className="admin-header-actions">
          <div className="admin-server-status" title={t("common:admin.serverStable")}>
            <span className="live-ping"></span>
            <span>{t("common:admin.serverStable")}</span>
          </div>

          <LanguageSwitcher />

          <button
            type="button"
            className="admin-icon-btn"
            onClick={toggleTheme}
            title={theme === "dark" ? t("common:themeLight") : t("common:themeDark")}
          >
            {theme === "dark" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <Link href="/chat" className="back-to-chat-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>{t("common:admin.backToChat")}</span>
          </Link>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <div className="admin-body">
        {/* Navigation Tabs */}
        <nav className="admin-tabs-nav" aria-label="Admin Navigation Tabs">
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "analytics" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("analytics")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
            <span>{t("common:admin.tabAnalytics")}</span>
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "models" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("models")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <span>{t("common:admin.tabModels")}</span>
            <span className="tab-pill">{models.filter((m) => m.enabled).length}</span>
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "users" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("users")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>{t("common:admin.tabUsers")}</span>
            <span className="tab-pill">{users.length}</span>
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "finance" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("finance")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
            <span>{t("common:admin.tabFinance")}</span>
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "settings" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("settings")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            <span>{t("common:admin.tabSettings")}</span>
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "logs" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("logs")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
            <span>{t("common:admin.tabLogs")}</span>
            <span className="live-dot-pulse"></span>
          </button>
        </nav>

        {/* TAB 1: ANALYTICS & OVERVIEW */}
        {activeTab === "analytics" && (
          <div className="admin-view-panel">
            {/* Quick Metrics Grid */}
            <div className="metrics-grid">
              <div className="metric-card">
                <div className="metric-header">
                  <span className="metric-title">{t("common:admin.totalMessages")}</span>
                  <span className="metric-badge green">+18.4%</span>
                </div>
                <div className="metric-value">{isFa ? "۸۲,۰۴۰" : "82,040"}</div>
                <div className="metric-footer">{isFa ? "پاسخ‌های داده شده در ۲۴ ساعت اخیر: ۴,۸۵۰" : "Processed in last 24h: 4,850"}</div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <span className="metric-title">{t("common:admin.totalTokens")}</span>
                  <span className="metric-badge blue">{isFa ? "ترافیک بهینه" : "Optimized"}</span>
                </div>
                <div className="metric-value">34.2M</div>
                <div className="metric-footer">{isFa ? "میانگین توکن به ازای هر پرامپت: ۴۱۸ توکن" : "Average per prompt: 418 tokens"}</div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <span className="metric-title">{t("common:admin.totalRevenue")}</span>
                  <span className="metric-badge purple">{isFa ? "شاپرک / ریالی" : "Shaparak Gateway"}</span>
                </div>
                <div className="metric-value">{isFa ? "۷۴,۵۰۰,۰۰۰" : "74,500,000"} <small>{t("common:admin.toman")}</small></div>
                <div className="metric-footer">{isFa ? "افزایش خرید بسته‌های پرو و سازمانی" : "Growth in Pro & Enterprise subscriptions"}</div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <span className="metric-title">{t("common:admin.avgLatency")}</span>
                  <span className="metric-badge cyan">{isFa ? "سرعت عالی" : "Fast Cluster"}</span>
                </div>
                <div className="metric-value">295 <small>{t("common:admin.ms")}</small></div>
                <div className="metric-footer">{isFa ? "اتصال داخلی مستقیم به سرورهای ابر آروان" : "Direct cluster link via Iran Cloud Edge"}</div>
              </div>
            </div>

            {/* Visual Charts & Breakdown */}
            <div className="admin-charts-row">
              {/* Traffic Chart Card */}
              <div className="admin-card flex-2">
                <div className="admin-card-header">
                  <div>
                    <h3 className="card-heading">{t("common:admin.chartTitle")}</h3>
                    <p className="card-subheading">{t("common:admin.chartSubtitle")}</p>
                  </div>
                  <button
                    type="button"
                    className="action-link-btn"
                    onClick={() => showToast(isFa ? "گزارش تحلیلی با موفقیت صادر شد" : "Analytics report exported successfully")}
                  >
                    {t("common:admin.exportExcel")}
                  </button>
                </div>

                <div className="chart-svg-container">
                  <svg className="chart-svg" viewBox="0 0 600 180" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <line x1="0" y1="40" x2="600" y2="40" stroke="rgba(255,255,255,0.06)" strokeDasharray="4" />
                    <line x1="0" y1="90" x2="600" y2="90" stroke="rgba(255,255,255,0.06)" strokeDasharray="4" />
                    <line x1="0" y1="140" x2="600" y2="140" stroke="rgba(255,255,255,0.06)" strokeDasharray="4" />

                    {/* Area fill */}
                    <path
                      d="M 20 150 Q 100 80 180 110 T 340 50 T 480 80 T 580 30 L 580 170 L 20 170 Z"
                      fill="url(#chartGradient)"
                    />
                    {/* Line path */}
                    <path
                      d="M 20 150 Q 100 80 180 110 T 340 50 T 480 80 T 580 30"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="3.5"
                    />

                    {/* Data dots */}
                    <circle cx="20" cy="150" r="5" fill="#3b82f6" />
                    <circle cx="180" cy="110" r="5" fill="#3b82f6" />
                    <circle cx="340" cy="50" r="5" fill="#38bdf8" />
                    <circle cx="480" cy="80" r="5" fill="#3b82f6" />
                    <circle cx="580" cy="30" r="6" fill="#60a5fa" />
                  </svg>

                  <div className="chart-days-legend">
                    {isFa ? (
                      <>
                        <span>شنبه</span>
                        <span>یکشنبه</span>
                        <span>دوشنبه</span>
                        <span>سه‌شنبه</span>
                        <span>چهارشنبه</span>
                        <span>پنج‌شنبه</span>
                        <span>امروز (جمعه)</span>
                      </>
                    ) : (
                      <>
                        <span>Sat</span>
                        <span>Sun</span>
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Today (Fri)</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Model Share Breakdown */}
              <div className="admin-card flex-1">
                <div className="admin-card-header">
                  <h3 className="card-heading">{t("common:admin.modelShare")}</h3>
                </div>

                <div className="model-share-list">
                  {models.map((m) => {
                    const totalCalls = models.reduce((acc, curr) => acc + curr.callsCount, 0);
                    const pct = Math.round((m.callsCount / totalCalls) * 100);
                    return (
                      <div key={m.id} className="share-item">
                        <div className="share-info">
                          <span className="share-name">{m.name}</span>
                          <span className="share-pct">{pct}٪ ({m.callsCount.toLocaleString("fa-IR")} بار)</span>
                        </div>
                        <div className="share-progress-track">
                          <div
                            className="share-progress-bar"
                            style={{
                              width: `${pct}%`,
                              backgroundColor:
                                m.id === "dorna-3"
                                  ? "#3b82f6"
                                  : m.id === "deepseek-r1"
                                  ? "#38bdf8"
                                  : m.id === "ava-ai"
                                  ? "#10b981"
                                  : "#f59e0b",
                            }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI MODELS MANAGEMENT */}
        {activeTab === "models" && (
          <div className="admin-view-panel">
            <div className="panel-actions-bar">
              <div>
                <h2 className="section-title">{t("common:admin.configureModels")}</h2>
                <p className="section-desc">{t("common:admin.configureDesc")}</p>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="action-link-btn"
                  onClick={handleResetModels}
                  title="بازنشانی تمام مدل‌ها به تنظیمات پیش‌فرض کارخانه"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                  </svg>
                  <span>{isFa ? "تنظیمات کارخانه" : "Reset Defaults"}</span>
                </button>
                <button
                  type="button"
                  className="primary-accent-btn"
                  onClick={() => setShowAddModelModal(true)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  <span>{t("common:admin.addNewModel")}</span>
                </button>
              </div>
            </div>

            <div className="models-management-layout">
              {/* Models List */}
              <div className="models-cards-col">
                {models.map((m) => (
                  <div
                    key={m.id}
                    className={`model-admin-card ${editingModel?.id === m.id ? "card-selected" : ""}`}
                    onClick={() => setEditingModel(m)}
                  >
                    <div className="model-card-top">
                      <div className="model-card-title-group">
                        <span className="model-title-text">{m.name}</span>
                        <span className="model-provider-badge">{m.provider}</span>
                      </div>
                      <label className="switch-toggle" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={m.enabled}
                          onChange={() => handleToggleModel(m.id)}
                        />
                        <span className="slider round"></span>
                      </label>
                    </div>

                    <div className="model-stats-row">
                      <span className="stat-pill">
                        {isFa ? `درخواست: ${m.callsCount.toLocaleString("fa-IR")}` : `Calls: ${m.callsCount.toLocaleString("en-US")}`}
                      </span>
                      <span className="stat-pill">{isFa ? `تاخیر: ${m.avgLatencyMs}ms` : `Latency: ${m.avgLatencyMs}ms`}</span>
                      <span className="stat-pill">{isFa ? `مکس توکن: ${m.maxTokens}` : `Max: ${m.maxTokens}`}</span>
                      <span className={`status-pill ${m.enabled ? "pill-active" : "pill-disabled"}`}>
                        {m.enabled ? (isFa ? "فعال در چت" : "Active") : (isFa ? "غیرفعال" : "Disabled")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Edit Model Configuration Inspector */}
              {editingModel && (
                <div className="model-inspector-panel">
                  <div className="inspector-header">
                    <div>
                      <h3 className="inspector-title">
                        {isFa ? `پیکربندی ${editingModel.name}` : `Configure ${editingModel.name}`}
                      </h3>
                      <small style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>
                        ID: {editingModel.id}
                      </small>
                    </div>
                    <span className="inspector-tag">{editingModel.tag}</span>
                  </div>

                  <div className="inspector-field">
                    <label>{isFa ? "نام نمایشی مدل:" : "Model Name:"}</label>
                    <input
                      type="text"
                      className="styled-input-text"
                      value={editingModel.name}
                      onChange={(e) =>
                        setEditingModel({ ...editingModel, name: e.target.value })
                      }
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div className="inspector-field">
                      <label>{isFa ? "سرور استنتاج / ارائه‌دهنده:" : "Provider / Node:"}</label>
                      <AppSelect
                        instanceId="admin-editing-provider"
                        options={[
                          { value: "موتور vLLM (سرور داخلی)", label: isFa ? "موتور vLLM (کلاستر GPU)" : "vLLM Internal Cluster", badge: "vLLM" },
                          { value: "سرور محلی Ollama", label: isFa ? "سرور محلی Ollama" : "Ollama Local Node", badge: "Ollama" },
                          { value: "درگاه DeepSeek API", label: isFa ? "درگاه اختصاصی DeepSeek" : "DeepSeek Cloud API", badge: "Cloud" },
                          { value: "درگاه OpenAI Compatible", label: isFa ? "سازگار با استاندارد OpenAI" : "OpenAI Compatible", badge: "OpenAI" },
                          { value: "کلاستر دانشگاه تهران / مرکز ملی", label: isFa ? "کلاستر دانشگاه تهران" : "Academic Cluster", badge: "Academic" },
                          { value: "سرور ابری آروان", label: isFa ? "ابر آروان (ArvanCloud)" : "ArvanCloud", badge: "Arvan" },
                        ]}
                        value={{
                          value: editingModel.provider,
                          label: editingModel.provider,
                        }}
                        onChange={(opt: any) =>
                          opt && setEditingModel({ ...editingModel, provider: opt.value })
                        }
                        isSearchable={true}
                      />
                    </div>
                    <div className="inspector-field">
                      <label>{isFa ? "برچسب تخصص (Tag):" : "Category Tag:"}</label>
                      <AppSelect
                        instanceId="admin-editing-tag"
                        options={[
                          { value: "مدل عمومی و چت", label: isFa ? "مدل عمومی و مکالمه" : "General Chat", badge: "Core" },
                          { value: "برنامه‌نویسی و کد", label: isFa ? "برنامه‌نویسی و توسعه" : "Coding & Dev", badge: "Code" },
                          { value: "استدلال منطقی و ریاضی", label: isFa ? "استدلال منطقی و ریاضی" : "Reasoning & Math", badge: "Logic" },
                          { value: "پاسخ سریع و بهینه", label: isFa ? "پاسخ سریع و بهینه" : "Fast & Compact", badge: "Speed" },
                          { value: "پزشکی و سلامت", label: isFa ? "پزشکی و سلامت" : "Medical & Health", badge: "Care" },
                          { value: "امور حقوقی و مالی", label: isFa ? "امور حقوقی و مالی" : "Legal & Finance", badge: "Biz" },
                          { value: "مدل سفارشی", label: isFa ? "مدل سفارشی و آزمایشی" : "Custom Model", badge: "Custom" },
                        ]}
                        value={{
                          value: editingModel.tag,
                          label: editingModel.tag,
                        }}
                        onChange={(opt: any) =>
                          opt && setEditingModel({ ...editingModel, tag: opt.value })
                        }
                        isSearchable={true}
                      />
                    </div>
                  </div>

                  <div className="inspector-field">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <label>{t("common:admin.temp")}:</label>
                      <strong style={{ color: "var(--accent-primary)", fontFamily: "var(--font-mono)" }}>
                        {editingModel.temperature}
                      </strong>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="1.0"
                      step="0.05"
                      value={editingModel.temperature}
                      onChange={(e) =>
                        setEditingModel({
                          ...editingModel,
                          temperature: parseFloat(e.target.value),
                        })
                      }
                      className="styled-slider"
                    />
                    <div className="slider-labels">
                      <span>{isFa ? "دقیق و مستند (0.1)" : "Focused (0.1)"}</span>
                      <span>{isFa ? "متعادل (0.7)" : "Balanced (0.7)"}</span>
                      <span>{isFa ? "بسیار خلاق (1.0)" : "Creative (1.0)"}</span>
                    </div>
                  </div>

                  <div className="inspector-field">
                    <label>{t("common:admin.maxTokens")}:</label>
                    <AppSelect
                      instanceId="admin-editing-max-tokens"
                      options={[
                        { value: 2048, label: isFa ? "۲۰۴۸ توکن (سریع و اقتصادی)" : "2048 Tokens (Fast)", badge: "2K" },
                        { value: 4096, label: isFa ? "۴۰۹۶ توکن (استاندارد چت)" : "4096 Tokens (Standard)", badge: "4K" },
                        { value: 8192, label: isFa ? "۸۱۹۲ توکن (استدلال سنگین و کد)" : "8192 Tokens (Extended)", badge: "8K" },
                        { value: 16384, label: isFa ? "۱۶۳۸۴ توکن (کانتکست حجیم)" : "16384 Tokens (Heavy)", badge: "16K" },
                      ]}
                      value={{
                        value: editingModel.maxTokens,
                        label: `${editingModel.maxTokens} ${isFa ? "توکن" : "Tokens"}`,
                      }}
                      onChange={(opt: any) =>
                        opt &&
                        setEditingModel({
                          ...editingModel,
                          maxTokens: Number(opt.value),
                        })
                      }
                      isSearchable={false}
                    />
                  </div>

                  <div className="inspector-field">
                    <label>{t("common:admin.systemPrompt")}:</label>
                    <textarea
                      rows={4}
                      className="styled-textarea"
                      value={editingModel.systemPrompt}
                      onChange={(e) =>
                        setEditingModel({
                          ...editingModel,
                          systemPrompt: e.target.value,
                        })
                      }
                    />
                    <small className="help-text">
                      {isFa
                        ? "این دستورالعمل به صورت سیستمی بر رفتار و پاسخ‌گویی مدل اعمال خواهد شد."
                        : "Controls the system persona and behavioral guidelines of this LLM."}
                    </small>
                  </div>

                  <div className="inspector-actions" style={{ flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="save-config-btn"
                      onClick={handleSaveModelConfig}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                        <polyline points="17 21 17 13 7 13 7 21" />
                        <polyline points="7 3 7 8 15 8" />
                      </svg>
                      <span>{t("common:admin.saveConfig")}</span>
                    </button>

                    <button
                      type="button"
                      className="test-prompt-btn"
                      onClick={() => {
                        setShowTestPromptModal(true);
                        setTestResult(null);
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                      <span>{t("common:admin.testPrompt")}</span>
                    </button>

                    <button
                      type="button"
                      className="table-action-btn"
                      style={{ color: "#ef4444", borderColor: "rgba(239, 68, 68, 0.3)" }}
                      onClick={() => handleDeleteModel(editingModel.id, editingModel.name)}
                      title="حذف این مدل از سیستم"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                      <span>{isFa ? "حذف مدل" : "Delete"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: USERS & QUOTAS */}
        {activeTab === "users" && (
          <div className="admin-view-panel">
            <div className="panel-actions-bar">
              <div>
                <h2 className="section-title">{t("common:admin.usersTitle")}</h2>
                <p className="section-desc">{t("common:admin.usersDesc")}</p>
              </div>

              <div className="users-filter-bar">
                <div className="search-box-wrap">
                  <span className="search-box-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    placeholder={t("common:admin.searchPlaceholder")}
                    className="search-input-styled"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                  />
                </div>

                <div className="filter-select-item" style={{ minWidth: "165px" }}>
                  <AppSelect
                    instanceId="admin-user-plan-filter"
                    options={[
                      { value: "all", label: isFa ? "همه پلن‌ها" : "All Plans", badge: "ALL" },
                      { value: "free", label: isFa ? "رایگان" : "Free Plan", badge: "Free" },
                      { value: "pro", label: isFa ? "حرفه‌ای (Pro)" : "Pro Plan", badge: "Pro" },
                      { value: "enterprise", label: isFa ? "سازمانی (Enterprise)" : "Enterprise", badge: "VIP" },
                    ]}
                    value={{
                      value: userPlanFilter,
                      label:
                        userPlanFilter === "all"
                          ? (isFa ? "همه پلن‌ها" : "All Plans")
                          : userPlanFilter === "free"
                          ? (isFa ? "رایگان" : "Free")
                          : userPlanFilter === "pro"
                          ? (isFa ? "حرفه‌ای" : "Pro")
                          : (isFa ? "سازمانی" : "Enterprise"),
                    }}
                    onChange={(opt: any) => opt && setUserPlanFilter(opt.value)}
                    isSearchable={false}
                  />
                </div>

                <div className="filter-select-item" style={{ minWidth: "155px" }}>
                  <AppSelect
                    instanceId="admin-user-status-filter"
                    options={[
                      { value: "all", label: isFa ? "همه وضعیت‌ها" : "All Status", badge: "ALL" },
                      { value: "active", label: isFa ? "فعال" : "Active Only", badge: "OK" },
                      { value: "suspended", label: isFa ? "معلق" : "Suspended", badge: "OFF" },
                    ]}
                    value={{
                      value: userStatusFilter,
                      label:
                        userStatusFilter === "all"
                          ? (isFa ? "همه وضعیت‌ها" : "All Status")
                          : userStatusFilter === "active"
                          ? (isFa ? "فعال" : "Active")
                          : (isFa ? "معلق" : "Suspended"),
                    }}
                    onChange={(opt: any) => opt && setUserStatusFilter(opt.value)}
                    isSearchable={false}
                  />
                </div>

                <div className="filter-count-badge">
                  <span>{isFa ? `${filteredUsers.length} کاربر` : `${filteredUsers.length} Users`}</span>
                </div>
              </div>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>{t("common:admin.userName")}</th>
                    <th>{t("common:admin.contact")}</th>
                    <th>{t("common:admin.plan")}</th>
                    <th>{t("common:admin.tokensUsed")}</th>
                    <th>{t("common:admin.joinDate")}</th>
                    <th>{t("common:admin.status")}</th>
                    <th>{t("common:admin.actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => {
                    const usagePct = Math.min(
                      100,
                      Math.round((user.tokensUsed / user.tokenLimit) * 100)
                    );
                    return (
                      <tr key={user.id}>
                        <td className="user-name-cell">
                          <div className="user-table-avatar">
                            {user.name.slice(0, 1)}
                          </div>
                          <span>{user.name}</span>
                        </td>
                        <td className="contact-cell">{user.contact}</td>
                        <td>
                          <span
                            className={`plan-badge ${
                              user.plan.includes("Enterprise")
                                ? "plan-ent"
                                : user.plan.includes("Pro")
                                ? "plan-pro"
                                : "plan-free"
                            }`}
                          >
                            {user.plan}
                          </span>
                        </td>
                        <td>
                          <div className="table-progress-wrap">
                            <div className="table-progress-bar">
                              <div
                                className="progress-fill"
                                style={{
                                  width: `${usagePct}%`,
                                  backgroundColor: usagePct > 90 ? "#ef4444" : "#3b82f6",
                                }}
                              ></div>
                            </div>
                            <span className="table-progress-text">
                              {user.tokensUsed.toLocaleString(isFa ? "fa-IR" : "en-US")} /{" "}
                              {user.tokenLimit.toLocaleString(isFa ? "fa-IR" : "en-US")} ({usagePct}%)
                            </span>
                          </div>
                        </td>
                        <td>{user.joinDate}</td>
                        <td>
                          <span
                            className={`user-status-pill ${
                              user.status === "active" ? "status-ok" : "status-blocked"
                            }`}
                          >
                            {user.status === "active" ? (isFa ? "فعال" : "Active") : (isFa ? "معلق" : "Suspended")}
                          </span>
                        </td>
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="table-action-btn"
                              onClick={() => handleToggleUserStatus(user.id)}
                            >
                              {user.status === "active" ? t("common:admin.suspend") : t("common:admin.activate")}
                            </button>
                            <button
                              type="button"
                              className="table-action-btn quota-btn"
                              onClick={() => showToast(isFa ? `سهمیه توکن کاربر ${user.name} به ۵۰۰,۰۰۰ افزایش یافت` : `Quota increased to 500k for ${user.name}`)}
                            >
                              {t("common:admin.addQuota")}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: FINANCE & PAYMENT GATEWAY */}
        {activeTab === "finance" && (
          <div className="admin-view-panel">
            <div className="panel-actions-bar">
              <div>
                <h2 className="section-title">{t("common:admin.financeTitle")}</h2>
                <p className="section-desc">{t("common:admin.financeDesc")}</p>
              </div>

              <button
                type="button"
                className="primary-accent-btn"
                onClick={() => showToast(isFa ? "خروجی گزارش مالی برای حسابداری دانلود شد" : "Financial statement downloaded")}
              >
                {t("common:admin.exportExcel")}
              </button>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>{isFa ? "شناسه" : "ID"}</th>
                    <th>{isFa ? "نام خریدار" : "Customer"}</th>
                    <th>{isFa ? "مبلغ پرداختی" : "Amount"}</th>
                    <th>{isFa ? "درگاه پرداخت" : "Gateway"}</th>
                    <th>{isFa ? "کد پیگیری شاپرک" : "Shaparak Ref"}</th>
                    <th>{isFa ? "تاریخ و ساعت" : "Date & Time"}</th>
                    <th>{isFa ? "وضعیت تراکنش" : "Status"}</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id}>
                      <td>{tx.id}</td>
                      <td>{tx.user}</td>
                      <td className="amount-cell">
                        {tx.amountToman.toLocaleString(isFa ? "fa-IR" : "en-US")} {t("common:admin.toman")}
                      </td>
                      <td>{tx.gateway}</td>
                      <td className="ref-cell">{tx.refId}</td>
                      <td>{tx.date}</td>
                      <td>
                        <span
                          className={`tx-status ${
                            tx.status === "موفق" ? "tx-success" : "tx-fail"
                          }`}
                        >
                          {tx.status === "موفق" ? (isFa ? "موفق" : "Success") : (isFa ? "ناموفق" : "Failed")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: SYSTEM & GATEWAY SETTINGS */}
        {activeTab === "settings" && (
          <div className="admin-view-panel">
            <div className="panel-actions-bar">
              <div>
                <h2 className="section-title">{t("common:admin.settingsTitle")}</h2>
                <p className="section-desc">{t("common:admin.settingsDesc")}</p>
              </div>
            </div>

            <form onSubmit={handleSaveSettings} className="settings-form-layout">
              <div className="settings-section-card">
                <h3 className="settings-card-title">{isFa ? "تنظیمات درگاه بانکی زرین‌پال (ZarinPal v4)" : "ZarinPal v4 Gateway Configuration"}</h3>

                <div className="form-group">
                  <label>{isFa ? "کد مرچنت شاپرک (Merchant ID):" : "Merchant ID:"}</label>
                  <input
                    type="text"
                    className="styled-input-text font-mono-dir"
                    value={settings.zarinpalMerchant}
                    onChange={(e) =>
                      setSettings({ ...settings, zarinpalMerchant: e.target.value })
                    }
                  />
                  <small className="help-text">{isFa ? "کد ۳۶ کاراکتری دریافت‌شده از پنل زرین‌پال یا درگاه سداد" : "36-character key from ZarinPal merchant console"}</small>
                </div>

                <div className="form-group-checkbox">
                  <label className="switch-toggle">
                    <input
                      type="checkbox"
                      checked={settings.sandboxMode}
                      onChange={(e) =>
                        setSettings({ ...settings, sandboxMode: e.target.checked })
                      }
                    />
                    <span className="slider round"></span>
                  </label>
                  <span>{isFa ? "حالت آزمایشی زرین‌پال (Sandbox Mode)" : "ZarinPal Sandbox Test Mode"}</span>
                </div>
              </div>

              {/* LLM API Gateway Engine Card */}
              <div className="settings-section-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 className="settings-card-title" style={{ margin: 0, border: "none", padding: 0 }}>
                    {isFa ? "موتور استنتاج هوش مصنوعی واقعی (Real LLM API Gateway)" : "Real LLM Inference Gateway"}
                  </h3>
                  <span className="metric-badge green">
                    {isFa ? "فعال و متصل" : "Live & Connected"}
                  </span>
                </div>

                <div className="form-group">
                  <label>{isFa ? "ارائه‌دهنده سرویس هوش مصنوعی:" : "Inference Provider:"}</label>
                  <AppSelect
                    instanceId="admin-provider-select"
                    options={[
                      {
                        value: "free-live",
                        label: isFa ? "🌐 موتور رایگان زنده بین‌المللی" : "🌐 Free Live LLM Engine",
                        sublabel: isFa ? "بدون نیاز به کلید / آماده به کار" : "Zero Key Required / Ready to Use",
                        badge: "Free Live",
                      },
                      {
                        value: "openai",
                        label: isFa ? "🔑 اتصال با کلید اختصاصی OpenAI" : "🔑 OpenAI API Key",
                        sublabel: "GPT-4o / GPT-4o-mini",
                        badge: "OpenAI",
                      },
                      {
                        value: "deepseek",
                        label: isFa ? "⚡ کلید اختصاصی DeepSeek API" : "⚡ DeepSeek API Key",
                        sublabel: "DeepSeek-V3 / DeepSeek-R1",
                        badge: "DeepSeek",
                      },
                      {
                        value: "groq",
                        label: isFa ? "🚀 کلید اختصاصی Groq" : "🚀 Groq API",
                        sublabel: "Llama 3.3 Ultra-fast LPU",
                        badge: "Groq",
                      },
                      {
                        value: "ollama",
                        label: isFa ? "🖥️ سرور محلی Ollama / vLLM" : "🖥️ Self-hosted Ollama / vLLM",
                        sublabel: isFa ? "کلاستر اختصاصی سرور داخلی" : "On-premise Cluster",
                        badge: "Local",
                      },
                    ]}
                    value={{
                      value: settings.llmProvider,
                      label:
                        settings.llmProvider === "free-live"
                          ? (isFa ? "🌐 موتور رایگان زنده بین‌المللی" : "🌐 Free Live LLM Engine")
                          : settings.llmProvider === "openai"
                          ? "🔑 OpenAI API"
                          : settings.llmProvider === "deepseek"
                          ? "⚡ DeepSeek API"
                          : settings.llmProvider === "groq"
                          ? "🚀 Groq API"
                          : "🖥️ Ollama / Local",
                    }}
                    onChange={(opt: any) =>
                      opt && setSettings({ ...settings, llmProvider: opt.value })
                    }
                    isSearchable={false}
                  />
                  <small className="help-text">
                    {settings.llmProvider === "free-live"
                      ? (isFa ? "سرویس فعال است و تمامی مدل‌ها (درنا، مارال، سینا و ...) با استنتاج هوش مصنوعی واقعی و بدون نیاز به کلید پاسخ تولید می‌کنند." : "Free live inference engine active without any billing or API key required.")
                      : (isFa ? "می‌توانید کلید API اختصاصی خود را وارد کنید تا تمام ترافیک چت از طریق حساب شما پردازش شود." : "Traffic will be routed through your custom provider credentials.")}
                  </small>
                </div>

                {settings.llmProvider !== "free-live" && (
                  <>
                    <div className="form-group">
                      <label>{isFa ? "کلید API اختصاصی (API Key):" : "Custom API Key:"}</label>
                      <input
                        type="password"
                        placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
                        className="styled-input-text font-mono-dir"
                        value={settings.customApiKey}
                        onChange={(e) => setSettings({ ...settings, customApiKey: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>{isFa ? "آدرس آستانه سرویس (Endpoint URL):" : "Endpoint URL:"}</label>
                      <input
                        type="text"
                        placeholder="https://api.openai.com/v1/chat/completions"
                        className="styled-input-text font-mono-dir"
                        value={settings.customApiEndpoint}
                        onChange={(e) => setSettings({ ...settings, customApiEndpoint: e.target.value })}
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="settings-section-card">
                <h3 className="settings-card-title">{isFa ? "زیرساخت سرور و وب‌سوکت SignalR" : "SignalR WebSocket & Cluster Infrastructure"}</h3>

                <div className="form-group">
                  <label>{isFa ? "آدرس هاب ارتباط بلادرنگ (SignalR Hub URL):" : "SignalR Hub URL:"}</label>
                  <input
                    type="text"
                    className="styled-input-text font-mono-dir"
                    value={settings.signalrHubUrl}
                    onChange={(e) =>
                      setSettings({ ...settings, signalrHubUrl: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>{isFa ? "میزبانی و شبکه ارتباطی (Server Region):" : "Hosting Node Region:"}</label>
                  <AppSelect
                    instanceId="admin-server-region-select"
                    options={[
                      {
                        value: "دیتاسنتر داخلی (ابر آروان - تهران)",
                        label: isFa ? "دیتاسنتر داخلی (ابر آروان - تهران)" : "ArvanCloud (Tehran, Iran)",
                        sublabel: isFa ? "پینگ زیر ۱۰ میلی‌ثانیه داخل شبکه ملی" : "Sub-10ms latency in national network",
                        badge: "IR-Tehran",
                      },
                      {
                        value: "دیتاسنتر پارس‌آنلاین (پردیس تهران)",
                        label: isFa ? "دیتاسنتر پارس‌آنلاین (پردیس تهران)" : "ParsOnline (Pardis Tehran)",
                        sublabel: isFa ? "کلاستر فیبر نوری پرسرعت اختصاصی" : "Dedicated high-speed fiber cluster",
                        badge: "IR-Pardis",
                      },
                      {
                        value: "دیتاسنتر آسیاتک (برج میلاد تهران)",
                        label: isFa ? "دیتاسنتر آسیاتک (برج میلاد تهران)" : "Asiatech (Milad Tower)",
                        sublabel: isFa ? "مرکز تبادل ترافیک IXP ایران" : "Iran IXP Traffic Exchange",
                        badge: "IR-Milad",
                      },
                      {
                        value: "دیتاسنتر هتزنر (فرانکفورت آلمان)",
                        label: isFa ? "دیتاسنتر هتزنر (فرانکفورت آلمان)" : "Hetzner (Frankfurt, Germany)",
                        sublabel: isFa ? "سرور بین‌المللی با پهنای باند ۱۰ گیگابیت" : "International 10Gbps uplink",
                        badge: "EU-West",
                      },
                      {
                        value: "کلاستر خصوصی داخلی (On-Premises)",
                        label: isFa ? "کلاستر اختصاصی سازمانی (On-Premises)" : "On-Premises Private Cluster",
                        sublabel: isFa ? "بدون اتصال به اینترنت / امنیت حداکثری" : "Air-gapped maximum security",
                        badge: "Local",
                      },
                    ]}
                    value={{
                      value: settings.serverRegion,
                      label: settings.serverRegion,
                    }}
                    onChange={(opt: any) =>
                      opt && setSettings({ ...settings, serverRegion: opt.value })
                    }
                    isSearchable={false}
                  />
                </div>

                <div className="form-group">
                  <label>{isFa ? "حداکثر درخواست مجاز در دقیقه به ازای هر IP (Rate Limit):" : "Rate Limit per IP / Min:"}</label>
                  <input
                    type="number"
                    className="styled-input-text font-mono-dir"
                    value={settings.maxRequestsPerMin}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        maxRequestsPerMin: parseInt(e.target.value),
                      })
                    }
                  />
                </div>

                <div className="form-group-checkbox">
                  <label className="switch-toggle">
                    <input
                      type="checkbox"
                      checked={settings.profanityFilter}
                      onChange={(e) =>
                        setSettings({ ...settings, profanityFilter: e.target.checked })
                      }
                    />
                    <span className="slider round"></span>
                  </label>
                  <span>{isFa ? "فعال‌بودن فیلتر هوشمند کلمات و پالایش محتوا" : "Enable Smart Content Moderation Filter"}</span>
                </div>

                <div className="form-group-checkbox">
                  <label className="switch-toggle">
                    <input
                      type="checkbox"
                      checked={settings.enableWebSearchRag ?? true}
                      onChange={(e) =>
                        setSettings({ ...settings, enableWebSearchRag: e.target.checked })
                      }
                    />
                    <span className="slider round"></span>
                  </label>
                  <span>{isFa ? "فعال‌بودن ماژول جستجوی زنده وب و بازیابی دانش (Web Search RAG)" : "Enable Live Web Search & RAG Knowledge Retrieval"}</span>
                </div>
              </div>

              <div className="settings-submit-bar">
                <button type="submit" className="primary-accent-btn">
                  {t("common:admin.saveAllSettings")}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 6: LIVE TRAFFIC LOGS */}
        {activeTab === "logs" && (
          <div className="admin-view-panel">
            <div className="panel-actions-bar">
              <div>
                <h2 className="section-title">{t("common:admin.logsTitle")}</h2>
                <p className="section-desc">{t("common:admin.logsDesc")}</p>
              </div>

              <button
                type="button"
                className="action-link-btn"
                onClick={() => showToast(isFa ? "تاریخچه لاگ‌ها با موفقیت رفرش شد" : "Logs refreshed successfully")}
              >
                {isFa ? "تازه‌سازی لحظه‌ای" : "Refresh Stream"}
              </button>
            </div>

            <div className="logs-terminal-window">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="terminal-title">live-stream://inference.engine.local</span>
                <span className="terminal-badge">STABLE</span>
              </div>

              <div className="terminal-content" dir="ltr">
                {logs.map((log) => (
                  <div key={log.id} className={`log-row log-${log.level}`}>
                    <span className="log-time">[{log.timestamp}]</span>
                    <span className="log-badge-model">{log.model}</span>
                    <span className={`log-code code-${log.status}`}>{log.status} OK</span>
                    <span className="log-meta">{isFa ? "تاخیر:" : "Latency:"} {log.latencyMs}ms</span>
                    <span className="log-meta">{isFa ? "توکن:" : "Tokens:"} {log.tokens}</span>
                    <span className="log-ip">{log.ip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal: Add New Model */}
      {showAddModelModal && (
        <div className="admin-modal-backdrop" onClick={() => setShowAddModelModal(false)}>
          <div className="admin-modal-content" onClick={(e) => e.stopPropagation()} dir={isFa ? "rtl" : "ltr"}>
            <h3 className="modal-title">{isFa ? "افزودن مدل زبانی جدید" : "Add New Language Model"}</h3>
            <p className="modal-desc">
              {isFa
                ? "اتصال مدل بومی ایرانی یا مدل متن‌باز جدید به سامانه چت با ذخیره‌سازی ابری"
                : "Connect a custom local Iranian or open-source LLM to the chat pipeline"}
            </p>

            <div className="form-group">
              <label>{isFa ? "نام مدل:" : "Model Name:"}</label>
              <input
                type="text"
                placeholder={isFa ? "مثال: امید (Omid 14B)" : "e.g. Omid 14B / Dorna 2"}
                className="styled-input-text"
                value={newModelName}
                onChange={(e) => setNewModelName(e.target.value)}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div className="form-group">
                <label>{isFa ? "سرور استنتاج:" : "Provider / Node:"}</label>
                <AppSelect
                  instanceId="admin-new-model-provider"
                  options={[
                    { value: "موتور vLLM (سرور داخلی)", label: isFa ? "موتور vLLM (کلاستر GPU)" : "vLLM GPU Engine", badge: "vLLM" },
                    { value: "سرور محلی Ollama", label: isFa ? "سرور محلی Ollama" : "Ollama Local", badge: "Ollama" },
                    { value: "درگاه OpenAI Compatible", label: isFa ? "سازگار با پروتکل OpenAI" : "OpenAI Compatible", badge: "OpenAI" },
                    { value: "درگاه DeepSeek API", label: isFa ? "درگاه ابری DeepSeek" : "DeepSeek Cloud", badge: "DeepSeek" },
                    { value: "سرور ابری آروان", label: isFa ? "کلاستر ابری آروان" : "ArvanCloud", badge: "Arvan" },
                  ]}
                  value={newModelProvider ? { value: newModelProvider, label: newModelProvider } : null}
                  placeholder={isFa ? "انتخاب سرور استنتاج..." : "Select provider..."}
                  onChange={(opt: any) => setNewModelProvider(opt ? opt.value : "")}
                  isSearchable={true}
                />
              </div>
              <div className="form-group">
                <label>{isFa ? "برچسب تخصص:" : "Tag:"}</label>
                <AppSelect
                  instanceId="admin-new-model-tag"
                  options={[
                    { value: "مدل عمومی و چت", label: isFa ? "عمومی و مکالمه" : "General Chat", badge: "Core" },
                    { value: "برنامه‌نویسی و کد", label: isFa ? "برنامه‌نویسی و کد" : "Coding & Dev", badge: "Dev" },
                    { value: "استدلال منطقی و ریاضی", label: isFa ? "استدلال منطقی و ریاضی" : "Reasoning & Math", badge: "Logic" },
                    { value: "مدل سفارشی", label: isFa ? "مدل سفارشی سازمانی" : "Custom Enterprise", badge: "Custom" },
                  ]}
                  value={{ value: newModelTag, label: newModelTag }}
                  onChange={(opt: any) => setNewModelTag(opt ? opt.value : "مدل سفارشی")}
                  isSearchable={true}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div className="form-group">
                <label>{isFa ? `دماسنج (${newModelTemp}):` : `Temperature (${newModelTemp}):`}</label>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={newModelTemp}
                  onChange={(e) => setNewModelTemp(parseFloat(e.target.value))}
                  className="styled-slider"
                />
              </div>
              <div className="form-group">
                <label>{isFa ? "حداکثر توکن:" : "Max Tokens:"}</label>
                <AppSelect
                  instanceId="admin-new-model-tokens"
                  options={[
                    { value: 2048, label: "2048 Tokens", badge: "2K" },
                    { value: 4096, label: "4096 Tokens", badge: "4K" },
                    { value: 8192, label: "8192 Tokens", badge: "8K" },
                    { value: 16384, label: "16384 Tokens", badge: "16K" },
                  ]}
                  value={{
                    value: newModelMaxTokens,
                    label: `${newModelMaxTokens} Tokens`,
                  }}
                  onChange={(opt: any) =>
                    opt && setNewModelMaxTokens(Number(opt.value))
                  }
                  isSearchable={false}
                />
              </div>
            </div>

            <div className="form-group">
              <label>{isFa ? "پرامپت سیستمی مدل:" : "System Prompt:"}</label>
              <textarea
                rows={3}
                className="styled-textarea"
                value={newModelSystemPrompt}
                onChange={(e) => setNewModelSystemPrompt(e.target.value)}
              />
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="save-config-btn"
                onClick={() => {
                  if (!newModelName.trim()) {
                    showToast(isFa ? "لطفاً نام مدل را وارد نمایید" : "Please enter model name");
                    return;
                  }
                  const created = addModelStore({
                    name: newModelName.trim(),
                    provider: newModelProvider.trim() || (isFa ? "سرور اختصاصی" : "Dedicated Server"),
                    tag: newModelTag.trim() || (isFa ? "مدل سفارشی" : "Custom Model"),
                    enabled: true,
                    temperature: newModelTemp,
                    maxTokens: newModelMaxTokens,
                    systemPrompt: newModelSystemPrompt.trim(),
                    callsCount: 0,
                    avgLatencyMs: 250,
                  });
                  setEditingModel(created);
                  setShowAddModelModal(false);
                  setNewModelName("");
                  setNewModelProvider("");
                  showToast(
                    isFa
                      ? `مدل «${created.name}» با موفقیت افزوده شد و در چت فعال گردید`
                      : `Model "${created.name}" added and enabled in chat`
                  );
                }}
              >
                {isFa ? "تایید و افزودن به لیست" : "Confirm & Add"}
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowAddModelModal(false)}
              >
                {isFa ? "انصراف" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Interactive Prompt Evaluation Sandbox */}
      {showTestPromptModal && editingModel && (
        <div className="admin-modal-backdrop" onClick={() => setShowTestPromptModal(false)}>
          <div
            className="admin-modal-content"
            style={{ maxWidth: "720px", maxHeight: "90vh", overflowY: "auto" }}
            onClick={(e) => e.stopPropagation()}
            dir={isFa ? "rtl" : "ltr"}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h3 className="modal-title">
                  {isFa ? "محیط ارزیابی استنتاج و تست پرامپت (Inference Sandbox)" : "Inference & Prompt Evaluation Sandbox"}
                </h3>
                <p className="modal-desc">
                  {isFa
                    ? `ارزیابی بلادرنگ پاسخ مدل «${editingModel.name}» بر اساس دماسنج و پرامپت سیستمی تعریف‌شده`
                    : `Live testing of ${editingModel.name} using current temperature and system prompt`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTestPromptModal(false)}
                className="action-link-btn"
                style={{ padding: "4px 8px" }}
              >
                ✕
              </button>
            </div>

            {/* Model Params Pill Strip */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                background: "var(--bg-surface-elevated)",
                padding: "10px 14px",
                borderRadius: "var(--radius-md)",
                fontSize: "0.82rem",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <span>🧠 <strong>{editingModel.name}</strong></span>
              <span>•</span>
              <span>🌡️ {isFa ? "دماسنج:" : "Temp:"} <strong>{editingModel.temperature}</strong></span>
              <span>•</span>
              <span>⚡ {isFa ? "مکس توکن:" : "Max Tokens:"} <strong>{editingModel.maxTokens}</strong></span>
              <span>•</span>
              <span>🏷️ <strong>{editingModel.tag}</strong></span>
            </div>

            {/* System Prompt View */}
            <div className="form-group">
              <label style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                ⚙️ {isFa ? "پرامپت سیستمی فعال این مدل:" : "Active System Persona:"}
              </label>
              <div
                style={{
                  background: "var(--bg-input)",
                  padding: "8px 12px",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  border: "1px solid var(--border-subtle)",
                  maxHeight: "70px",
                  overflowY: "auto",
                }}
              >
                {editingModel.systemPrompt}
              </div>
            </div>

            {/* Test Prompt Input */}
            <div className="form-group">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <label>{isFa ? "پرامپت ورودی برای ارزیابی:" : "Test Prompt Input:"}</label>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    type="button"
                    className="action-link-btn"
                    style={{ fontSize: "0.72rem", padding: "2px 8px" }}
                    onClick={() =>
                      setTestPromptInput("یک تابع اتصال به درگاه پرداخت شاپرک یا زرین‌پال به زبان تایپ‌اسکریپت بنویس.")
                    }
                  >
                    {isFa ? "کدنویسی" : "Code"}
                  </button>
                  <button
                    type="button"
                    className="action-link-btn"
                    style={{ fontSize: "0.72rem", padding: "2px 8px" }}
                    onClick={() =>
                      setTestPromptInput("۳ ایده پول‌ساز بر پایه هوش مصنوعی مناسب بازار استارتاپی ایران پیشنهاد بده.")
                    }
                  >
                    {isFa ? "استارتاپ" : "Startup"}
                  </button>
                  <button
                    type="button"
                    className="action-link-btn"
                    style={{ fontSize: "0.72rem", padding: "2px 8px" }}
                    onClick={() =>
                      setTestPromptInput("یک متن نامه رسمی جهت درخواست تسهیلات شرکت‌های دانش‌بنیان بنویس.")
                    }
                  >
                    {isFa ? "اداری" : "Formal"}
                  </button>
                </div>
              </div>
              <textarea
                rows={3}
                className="styled-textarea"
                value={testPromptInput}
                onChange={(e) => setTestPromptInput(e.target.value)}
                placeholder={isFa ? "متن پرامپت تستی را اینجا بنویسید..." : "Type test prompt here..."}
              />
            </div>

            {/* Run Button */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                className="primary-accent-btn"
                style={{ flex: 1, justifyContent: "center" }}
                disabled={isTesting || !testPromptInput.trim()}
                onClick={handleRunTestPrompt}
              >
                {isTesting ? (
                  <>
                    <span className="live-ping"></span>
                    <span>{isFa ? "در حال اجرای استنتاج مدل..." : "Running Inference..."}</span>
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    <span>{isFa ? "اجرای ارزیابی استنتاج (Run Test)" : "Execute Test Inference"}</span>
                  </>
                )}
              </button>
            </div>

            {/* Result Box */}
            {testResult && (
              <div
                style={{
                  background: "var(--bg-surface-elevated)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  borderRadius: "var(--radius-md)",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  animation: "fadeIn 0.25s ease-out",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span className="metric-badge green">HTTP 200 OK</span>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                      ⏱️ {isFa ? "تاخیر استنتاج:" : "Latency:"} <strong>{testResult.latencyMs}ms</strong>
                    </span>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                      🔢 {isFa ? "توکن‌های تولیدی:" : "Tokens:"} <strong>{testResult.tokens}</strong>
                    </span>
                  </div>
                  <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 600 }}>
                    ✓ {isFa ? "استنتاج موفق" : "Successful"}
                  </span>
                </div>

                <div
                  style={{
                    background: "var(--bg-input)",
                    padding: "14px",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.88rem",
                    lineHeight: 1.7,
                    maxHeight: "260px",
                    overflowY: "auto",
                    whiteSpace: "pre-wrap",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border-subtle)",
                    direction: isFa ? "rtl" : "ltr",
                  }}
                >
                  {testResult.reply}
                </div>
              </div>
            )}

            <div className="modal-actions" style={{ justifyContent: "flex-end" }}>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowTestPromptModal(false)}
              >
                {isFa ? "بستن محیط تست" : "Close Sandbox"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
