import { type ReactNode } from "react";

interface BaseLayoutProps {
  children: ReactNode;
}

/**
 * 基础布局 — 无边框纯内容
 * 用于：落地页、关于、404 等
 */
export function BaseLayout({ children }: BaseLayoutProps) {
  return <div className="min-h-screen bg-white">{children}</div>;
}
