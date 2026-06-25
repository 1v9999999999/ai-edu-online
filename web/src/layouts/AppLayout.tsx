"use client";

import { type ReactNode } from "react";
import { AppHeader } from "@/components/layout/AppHeader";
import { AppSidebar } from "@/components/layout/AppSidebar";

interface AppLayoutProps {
  children: ReactNode;
  /** 当前侧边栏选中项 */
  activeKey?: string;
}

/**
 * 应用主布局 — 带顶部导航 + 侧边栏
 * 用于：首页、智能辅导、课程、批改等已登录页面
 */
export function AppLayout({ children, activeKey }: AppLayoutProps) {
  return (
    <div className="flex h-screen flex-col">
      <AppHeader />
      <div className="flex flex-1 overflow-hidden">
        <AppSidebar activeKey={activeKey} />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
