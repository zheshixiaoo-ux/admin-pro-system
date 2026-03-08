import { create } from "zustand";

export type User = {
  id: string;
  name: string;
  role: "admin" | "viewer";
};

type AuthState = {
  token: string;
  user: User | null;
  menus: string[];
  permissions: string[];
  setAuth: (payload: Partial<AuthState>) => void;
  logout: () => void;
};

const STORAGE_KEY = "ADMIN_AUTH";

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        token: "",
        user: null,
        menus: [],
        permissions: [],
      };
    }
    return JSON.parse(raw);
  } catch {
    return {
      token: "",
      user: null,
      menus: [],
      permissions: [],
    };
  }
}

function writeStorage(data: {
  token: string;
  user: User | null;
  menus: string[];
  permissions: string[];
}) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

const initial = readStorage();

export const useAuth = create<AuthState>((set, get) => ({
  token: initial.token || "",
  user: initial.user || null,
  menus: initial.menus || [],
  permissions: initial.permissions || [],

  setAuth: (payload) => {
    const nextState = {
      token: payload.token ?? get().token,
      user: payload.user ?? get().user,
      menus: payload.menus ?? get().menus,
      permissions: payload.permissions ?? get().permissions,
    };

    writeStorage(nextState);
    set(nextState);
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({
      token: "",
      user: null,
      menus: [],
      permissions: [],
    });
  },
}));