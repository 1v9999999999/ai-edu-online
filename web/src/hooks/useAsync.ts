"use client";

import { useState, useCallback } from "react";

type AsyncStatus = "idle" | "loading" | "success" | "error";

interface UseAsyncReturn<T> {
  data: T | null;
  status: AsyncStatus;
  error: string | null;
  run: (fn: () => Promise<T>) => Promise<T | null>;
  reset: () => void;
}

/**
 * 通用异步请求 Hook
 * 统一管理 loading / error / data 状态
 */
export function useAsync<T>(): UseAsyncReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (fn: () => Promise<T>): Promise<T | null> => {
    setStatus("loading");
    setError(null);
    try {
      const result = await fn();
      setData(result);
      setStatus("success");
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "请求失败");
      setStatus("error");
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setStatus("idle");
    setError(null);
  }, []);

  return { data, status, error, run, reset };
}
