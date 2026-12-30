import { create } from "zustand";

export interface NotificationItem {
  id: string;
  type: "model" | "token" | "security" | "system";
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  tagFa: string;
  tagEn: string;
  timeFa: string;
  timeEn: string;
  read: boolean;
  actionUrl?: string;
  actionTextFa?: string;
  actionTextEn?: string;
}

interface NotificationState {
  notifications: NotificationItem[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
  resetDefaultNotifications: () => void;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    type: "model",
    titleFa: "مدل هوش مصنوعی سینا (Sina AI) به نسخه ۲.۴ ارتقا یافت",
    titleEn: "Sina AI upgraded to version 2.4",
    descFa: "کاهش تاخیر استنتاج به ۲۲۰ میلی‌ثانیه، تسلط بر Next.js 14 App Router و پردازش کدهای تایپ‌اسکریپت.",
    descEn: "Inference latency reduced to 220ms with enhanced Next.js 14 & full-stack TypeScript reasoning.",
    tagFa: "ارتقای مدل",
    tagEn: "Model Update",
    timeFa: "۱۰ دقیقه پیش",
    timeEn: "10m ago",
    read: false,
    actionUrl: "/chat",
    actionTextFa: "تست مدل",
    actionTextEn: "Test Model",
  },
  {
    id: "notif-2",
    type: "token",
    titleFa: "۵۰,۰۰۰ توکن هدیه به کیف پول شما اضافه شد",
    titleEn: "50,000 bonus tokens added to your wallet",
    descFa: "هدیه فعال‌سازی حساب کاربری در پلتفرم چت؛ اکنون می‌توانید با تمامی مدل‌های بومی آزادانه گفتگو کنید.",
    descEn: "Welcome bonus credited to your balance. You can now chat across all local and global LLMs.",
    tagFa: "شارژ کیف‌پول",
    tagEn: "Wallet Bonus",
    timeFa: "۱ ساعت پیش",
    timeEn: "1h ago",
    read: false,
    actionUrl: "/chat",
    actionTextFa: "مشاهده موجودی",
    actionTextEn: "View Balance",
  },
  {
    id: "notif-3",
    type: "system",
    titleFa: "ماژول جستجوی زنده وب (Web RAG) فعال گردید",
    titleEn: "Live Web Search (RAG) module activated",
    descFa: "امکان استخراج اخبار لحظه‌ای و مقالات وب با اتصال مستقیم به پایگاه داده داک‌داک‌گو و گوگل.",
    descEn: "Real-time news retrieval and live web context enabled through Google & DuckDuckGo APIs.",
    tagFa: "قابلیت نو",
    tagEn: "New Feature",
    timeFa: "۵ ساعت پیش",
    timeEn: "5h ago",
    read: false,
  },
  {
    id: "notif-4",
    type: "security",
    titleFa: "نشست امن مرورگر با موفقیت ثبت شد",
    titleEn: "Secure browser session authorized",
    descFa: "ورود شما به سامانه با آی‌پی امن و گواهی رمزنگاری TLS تأیید گردید.",
    descEn: "Session established successfully over encrypted TLS tunnel.",
    tagFa: "امنیت",
    tagEn: "Security",
    timeFa: "دیروز",
    timeEn: "Yesterday",
    read: true,
  },
];

const STORAGE_KEY = "chatai_user_notifications_v1";

const getSavedNotifications = (): NotificationItem[] => {
  if (typeof window === "undefined") return INITIAL_NOTIFICATIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_NOTIFICATIONS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
};

const saveNotifications = (items: NotificationItem[]) => {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable
    }
  }
};

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: getSavedNotifications(),

  markAsRead: (id: string) => {
    const updated = get().notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    saveNotifications(updated);
    set({ notifications: updated });
  },

  markAllAsRead: () => {
    const updated = get().notifications.map((n) => ({ ...n, read: true }));
    saveNotifications(updated);
    set({ notifications: updated });
  },

  deleteNotification: (id: string) => {
    const updated = get().notifications.filter((n) => n.id !== id);
    saveNotifications(updated);
    set({ notifications: updated });
  },

  clearAll: () => {
    saveNotifications([]);
    set({ notifications: [] });
  },

  resetDefaultNotifications: () => {
    saveNotifications(INITIAL_NOTIFICATIONS);
    set({ notifications: INITIAL_NOTIFICATIONS });
  },
}));
