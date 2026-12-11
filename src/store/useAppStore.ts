import { create } from "zustand";
import { UserProfile } from "@/types/wordpress";

export interface RegistrationRecord {
  eventId: string;
  status: "receipt_submitted" | "approved" | "rejected";
  checkInCode: string;
  paidAmountIrr: number;
  registeredAt: string;
}

interface AppState {
  theme: "dark" | "light";
  toggleTheme: () => void;
  user: UserProfile | null;
  registrations: Record<string, RegistrationRecord>;
  login: (user: UserProfile) => void;
  logout: () => void;
  toggleStudentVerification: () => void;
  addRegistration: (eventId: string, record: RegistrationRecord) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: "dark",
  toggleTheme: () =>
    set((state) => {
      const nextTheme = state.theme === "dark" ? "light" : "dark";
      if (typeof document !== "undefined") {
        if (nextTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("tavana-theme", nextTheme);
      }
      return { theme: nextTheme };
    }),
  user: null,
  registrations: {},
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  toggleStudentVerification: () =>
    set((state) => {
      if (!state.user) return state;
      return {
        user: {
          ...state.user,
          isStudentVerified: !state.user.isStudentVerified,
        },
      };
    }),
  addRegistration: (eventId, record) =>
    set((state) => ({
      registrations: {
        ...state.registrations,
        [eventId]: record,
      },
    })),
}));