import type { AuthState } from "../types";

const STORAGE_KEY = "chat_auth";

interface StoredAuth {
  token: string;
  userId: number;
  username: string;
}

let internalState: StoredAuth | null = null;

function loadFromStorage(): StoredAuth | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredAuth;
    if (parsed.token && parsed.userId && parsed.username) {
      return parsed;
    }
  } catch {
  }
  return null;
}

function persist(state: StoredAuth | null): void {
  if (state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function getAuthState(): AuthState {
  const stored = loadFromStorage();
  if (stored && !internalState) {
    internalState = stored;
  }

  const setAuth = ({
    token,
    userId,
    username,
  }: {
    token: string;
    userId: number;
    username: string;
  }) => {
    internalState = { token, userId, username };
    persist(internalState);
  };

  const logout = () => {
    internalState = null;
    persist(null);
  };

  const checkAuth = () => {
    const refreshed = loadFromStorage();
    internalState = refreshed;
  };

  const token = internalState?.token ?? null;
  const userId = internalState?.userId ?? null;
  const username = internalState?.username ?? null;

  return {
    token,
    userId,
    username,
    isAuthenticated: Boolean(token),
    setAuth,
    logout,
    checkAuth,
  };
}

