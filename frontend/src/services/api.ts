import axios from "axios";

const getApiUrl = (): string => {
  if (typeof window !== "undefined") {
    const envUrl = import.meta.env.VITE_API_URL;
    return envUrl || "";
  }
  return import.meta.env.VITE_API_URL || "http://localhost:3000";
};

const API_URL = getApiUrl();

const api = axios.create({
  baseURL: `${API_URL}/api`,
});

api.interceptors.request.use((config) => {
  const raw = localStorage.getItem("chat_auth");
  if (raw) {
    try {
      const { token } = JSON.parse(raw) as { token?: string };
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
    }
  }
  return config;
});

export const authApi = {
  async login(payload: { email: string; password: string }) {
    const { data } = await api.post("/auth/login", payload);
    return data as { token: string; userId: number; username: string };
  },
  async register(payload: { email: string; password: string; username: string }) {
    const { data } = await api.post("/auth/register", payload);
    return data as { token: string; userId: number; username: string };
  },
};

export const messageApi = {
  async getConversations() {
    const { data } = await api.get("/messages/conversations");
    return data as Array<{
      user: { id: number; username: string; status: string };
      lastMessage: {
        id: number;
        text: string;
        createdAt: string;
        senderId: number;
        receiverId: number;
      };
    }>;
  },
  async getConversation(
    userId: number,
    limit?: number,
    beforeId?: number,
  ) {
    const params = new URLSearchParams();
    if (limit) params.append("limit", String(limit));
    if (beforeId) params.append("beforeId", String(beforeId));

    const { data } = await api.get(
      `/messages/${userId}${params.toString() ? `?${params.toString()}` : ""}`,
    );
    return data as {
      withUser: { id: number; username: string; status: string };
      messages: Array<{
        id: number;
        text: string;
        createdAt: string;
        senderId: number;
        receiverId: number;
        replyToId?: number | null;
      }>;
      hasMore: boolean;
      oldestMessageId: number | null;
    };
  },
  async sendMessage(payload: {
    receiverId: number;
    text: string;
    replyToId?: number | null;
  }) {
    const { data } = await api.post("/messages", payload);
    return data as {
      id: number;
      text: string;
      createdAt: string;
      senderId: number;
      receiverId: number;
      replyToId?: number | null;
    };
  },
};

export const userApi = {
  async getStatus() {
    const { data } = await api.get("/user/status");
    return data as { id: number; username: string; status: string };
  },
  async updateStatus(status: "ONLINE" | "AWAY" | "DND" | "OFFLINE") {
    const { data } = await api.put("/user/status", { status });
    return data as { id: number; username: string; status: string };
  },
};

export { API_URL };

