"use client";

import { type ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

/**
 * 认证布局 — 居中卡片式
 * 用于：登录、注册、忘记密码
 */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        {children}
      </div>
    </div>
  );
}
