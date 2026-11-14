"use client";

import { create } from "zustand";

export interface GlobalState {
  locale: "en" | "fa";
  setLocale: (locale: "en" | "fa") => void;
}

export const useGlobalStore = create<GlobalState>()((set) => ({
  locale: "en",
  setLocale: (locale: "en" | "fa") => set({ locale }),
}));
