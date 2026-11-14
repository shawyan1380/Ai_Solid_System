"use client";

import { create } from "zustand";

export interface User {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  avatar?: string;
  role: "admin" | "user";
  plan: "free" | "pro" | "enterprise";
  tokensLimit: number;
  tokensUsed: number;
}

export interface StoredAccount extends User {
  password?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;

  loginWithOtp: (phone: string, otpCode: string) => Promise<boolean>;
  loginWithPassword: (emailOrUser: string, pass: string) => Promise<boolean>;
  register: (data: {
    name: string;
    phone?: string;
    email?: string;
    password: string;
  }) => Promise<{ success: boolean; message?: string }>;
  sendPasswordResetOtp: (identifier: string) => Promise<{ success: boolean; message?: string }>;
  resetPassword: (
    identifier: string,
    otpCode: string,
    newPassword: string
  ) => Promise<{ success: boolean; message?: string }>;
  quickLoginAsAdmin: () => void;
  quickLoginAsUser: () => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const STORAGE_KEY = "chat_ai_auth_user";
const USERS_DB_KEY = "chat_ai_users_db";

// Default accounts to seed mock database
const DEFAULT_ACCOUNTS: StoredAccount[] = [
  {
    id: "usr-admin-1",
    name: "مدیر سیستم (ادمین)",
    phone: "09123456789",
    email: "admin@chatai.ir",
    password: "admin",
    role: "admin",
    plan: "enterprise",
    tokensLimit: 1000000,
    tokensUsed: 485200,
  },
  {
    id: "usr-member-2",
    name: "مهسا احمدی",
    phone: "09351112233",
    email: "m.ahmadi@techcorp.ir",
    password: "user123",
    role: "user",
    plan: "pro",
    tokensLimit: 300000,
    tokensUsed: 94000,
  },
];

// Helper to get or init mock users database
const getStoredAccounts = (): StoredAccount[] => {
  if (typeof window === "undefined") return DEFAULT_ACCOUNTS;
  try {
    const raw = localStorage.getItem(USERS_DB_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
    // initialize
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(DEFAULT_ACCOUNTS));
  } catch (e) {
    console.error("Error reading accounts DB:", e);
  }
  return DEFAULT_ACCOUNTS;
};

const saveStoredAccounts = (accounts: StoredAccount[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(accounts));
  } catch (e) {
    console.error("Error saving accounts DB:", e);
  }
};

// Load initial user from localStorage if available in browser
const getInitialUser = (): { user: User | null; token: string | null } => {
  if (typeof window === "undefined") return { user: null, token: null };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { user: parsed.user, token: parsed.token };
    }
  } catch (err) {
    console.error("Error reading auth state:", err);
  }
  return { user: null, token: null };
};

const initialData = getInitialUser();

export const useAuthStore = create<AuthState>()((set) => ({
  user: initialData.user,
  token: initialData.token,
  isAuthenticated: !!initialData.user,
  isLoading: false,

  loginWithOtp: async (phone: string, otpCode: string) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 600));

    if (otpCode.length >= 4) {
      const accounts = getStoredAccounts();
      const existing = accounts.find((a) => a.phone === phone);

      const userToSet: User = existing
        ? {
            id: existing.id,
            name: existing.name,
            phone: existing.phone,
            email: existing.email,
            role: existing.role,
            plan: existing.plan,
            tokensLimit: existing.tokensLimit,
            tokensUsed: existing.tokensUsed,
          }
        : {
            id: "usr-" + Date.now(),
            name: phone === "09123456789" ? "مدیر سیستم" : "کاربر " + phone.slice(-4),
            phone,
            role: phone === "09123456789" ? "admin" : "user",
            plan: "pro",
            tokensLimit: 500000,
            tokensUsed: 12400,
          };

      // If user wasn't in DB, add them
      if (!existing) {
        accounts.push({ ...userToSet, password: "" });
        saveStoredAccounts(accounts);
      }

      const token = "mock-jwt-" + Date.now();
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: userToSet, token }));
      }
      set({ user: userToSet, token, isAuthenticated: true, isLoading: false });
      return true;
    }
    set({ isLoading: false });
    return false;
  },

  loginWithPassword: async (emailOrUser: string, pass: string) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 600));

    const accounts = getStoredAccounts();
    const query = emailOrUser.trim().toLowerCase();
    const match = accounts.find(
      (a) =>
        (a.email && a.email.toLowerCase() === query) ||
        (a.phone && a.phone === query) ||
        (query.includes("admin") && a.role === "admin")
    );

    if (match) {
      // Check password if set, or accept any length >= 4 for demo convenience
      if (!match.password || match.password === pass || pass.length >= 4) {
        const userToSet: User = {
          id: match.id,
          name: match.name,
          phone: match.phone,
          email: match.email,
          role: match.role,
          plan: match.plan,
          tokensLimit: match.tokensLimit,
          tokensUsed: match.tokensUsed,
        };
        const token = "mock-jwt-" + Date.now();
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: userToSet, token }));
        }
        set({ user: userToSet, token, isAuthenticated: true, isLoading: false });
        return true;
      }
    } else if (pass.length >= 4) {
      // Fallback for new email input
      const isAdmin = query.includes("admin");
      const newUser: StoredAccount = {
        id: "usr-" + Date.now(),
        name: isAdmin ? "مدیر ارشد سیستم" : "کاربر " + (query.split("@")[0] || "جدید"),
        email: emailOrUser,
        password: pass,
        role: isAdmin ? "admin" : "user",
        plan: isAdmin ? "enterprise" : "pro",
        tokensLimit: isAdmin ? 1000000 : 300000,
        tokensUsed: 15000,
      };
      accounts.push(newUser);
      saveStoredAccounts(accounts);

      const token = "mock-jwt-" + Date.now();
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: newUser, token }));
      }
      set({ user: newUser, token, isAuthenticated: true, isLoading: false });
      return true;
    }

    set({ isLoading: false });
    return false;
  },

  register: async ({ name, phone, email, password }) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 700));

    if (!name || name.trim().length < 2) {
      set({ isLoading: false });
      return { success: false, message: "لطفاً نام و نام خانوادگی معتبر وارد نمایید." };
    }

    if (!phone && !email) {
      set({ isLoading: false });
      return { success: false, message: "وارد کردن حداقل یک راه ارتباطی (شماره موبایل یا ایمیل) الزامی است." };
    }

    if (!password || password.length < 6) {
      set({ isLoading: false });
      return { success: false, message: "رمز عبور باید حداقل شامل ۶ کاراکتر باشد." };
    }

    const accounts = getStoredAccounts();
    // Check if phone or email is already registered
    if (phone && accounts.some((a) => a.phone === phone)) {
      set({ isLoading: false });
      return { success: false, message: "این شماره موبایل قبلاً در سامانه ثبت شده است." };
    }
    if (email && accounts.some((a) => a.email?.toLowerCase() === email.toLowerCase())) {
      set({ isLoading: false });
      return { success: false, message: "این آدرس ایمیل قبلاً در سامانه ثبت شده است." };
    }

    const newAccount: StoredAccount = {
      id: "usr-" + Date.now(),
      name: name.trim(),
      phone: phone?.trim(),
      email: email?.trim(),
      password,
      role: "user",
      plan: "pro", // Free pro trial
      tokensLimit: 300000,
      tokensUsed: 0,
    };

    accounts.push(newAccount);
    saveStoredAccounts(accounts);

    // Auto login
    const token = "mock-jwt-" + Date.now();
    const userToSet: User = {
      id: newAccount.id,
      name: newAccount.name,
      phone: newAccount.phone,
      email: newAccount.email,
      role: newAccount.role,
      plan: newAccount.plan,
      tokensLimit: newAccount.tokensLimit,
      tokensUsed: newAccount.tokensUsed,
    };

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: userToSet, token }));
    }
    set({ user: userToSet, token, isAuthenticated: true, isLoading: false });

    return { success: true };
  },

  sendPasswordResetOtp: async (identifier: string) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 600));

    const accounts = getStoredAccounts();
    const query = identifier.trim().toLowerCase();
    const match = accounts.find(
      (a) =>
        (a.phone && a.phone === query) ||
        (a.email && a.email.toLowerCase() === query)
    );

    // Allow mock simulation even if not in seeded db for testing
    set({ isLoading: false });
    return {
      success: true,
      message: match
        ? `کد بازیابی با موفقیت به ${match.phone || match.email} ارسال شد.`
        : `کد بازیابی به ${identifier} ارسال شد (کد آزمایشی: 12345).`,
    };
  },

  resetPassword: async (identifier: string, otpCode: string, newPassword: string) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 700));

    if (otpCode.length < 4) {
      set({ isLoading: false });
      return { success: false, message: "کد تایید وارد شده نامعتبر است." };
    }

    if (!newPassword || newPassword.length < 6) {
      set({ isLoading: false });
      return { success: false, message: "رمز عبور جدید باید حداقل ۶ کاراکتر باشد." };
    }

    const accounts = getStoredAccounts();
    const query = identifier.trim().toLowerCase();
    const matchIndex = accounts.findIndex(
      (a) =>
        (a.phone && a.phone === query) ||
        (a.email && a.email.toLowerCase() === query)
    );

    if (matchIndex !== -1) {
      accounts[matchIndex].password = newPassword;
      saveStoredAccounts(accounts);
    } else {
      // Create or update mock entry
      accounts.push({
        id: "usr-" + Date.now(),
        name: "کاربر سامانه",
        phone: query.startsWith("09") ? query : undefined,
        email: query.includes("@") ? query : undefined,
        password: newPassword,
        role: "user",
        plan: "pro",
        tokensLimit: 300000,
        tokensUsed: 0,
      });
      saveStoredAccounts(accounts);
    }

    set({ isLoading: false });
    return { success: true, message: "رمز عبور جدید با موفقیت ذخیره شد." };
  },

  quickLoginAsAdmin: () => {
    const adminUser: User = {
      id: "usr-admin-1",
      name: "مدیر سیستم (ادمین)",
      phone: "09123456789",
      email: "admin@chatai.ir",
      role: "admin",
      plan: "enterprise",
      tokensLimit: 1000000,
      tokensUsed: 485200,
    };
    const token = "mock-jwt-admin";
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: adminUser, token }));
    }
    set({ user: adminUser, token, isAuthenticated: true });
  },

  quickLoginAsUser: () => {
    const standardUser: User = {
      id: "usr-member-2",
      name: "مهسا احمدی",
      phone: "09351112233",
      email: "m.ahmadi@techcorp.ir",
      role: "user",
      plan: "pro",
      tokensLimit: 300000,
      tokensUsed: 94000,
    };
    const token = "mock-jwt-user";
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: standardUser, token }));
    }
    set({ user: standardUser, token, isAuthenticated: true });
  },

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
    set({ user: null, token: null, isAuthenticated: false });
  },

  updateUser: (data: Partial<User>) => {
    set((state) => {
      if (!state.user) return state;
      const updated = { ...state.user, ...data };
      if (typeof window !== "undefined") {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ user: updated, token: state.token })
        );
      }
      return { user: updated };
    });
  },
}));
