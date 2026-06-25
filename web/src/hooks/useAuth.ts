"use client";

import { useState, useEffect, useCallback } from "react";

interface User {
  id: number;
  name: string;
  role: "student" | "teacher";
  avatar?: string;
}

interface UseAuthReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (token: string) => void;
  logout: () => void;
}

/**
 * 用户认证 Hook
 * 管理本地 token + 用户信息
 */
export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const stored = localStorage.getItem("user");
    if (token && stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
  }, []);

  const login = useCallback((token: string) => {
    setLoading(true);
    setError(null);
    try {
      // 解析 JWT payload（如有），否则用占位
      const payload = token.split(".")[1];
      const decoded = payload
        ? JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")))
        : { sub: "user", role: "student" };

      const u: User = {
        id: decoded.id ?? 0,
        name: decoded.name ?? decoded.sub ?? "用户",
        role: decoded.role ?? "student",
        avatar: decoded.avatar,
      };
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(u));
      setUser(u);
    } catch {
      setError("登录信息解析失败");
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }, []);

  return { user, loading, error, login, logout };
}
