"use client";

import Link from "next/link";

interface AppSidebarProps {
  activeKey?: string;
}

const menuItems = [
  { key: "dashboard", label: "仪表盘", href: "/dashboard", icon: "📊" },
  { key: "tutor", label: "智能辅导", href: "/tutor", icon: "🎯" },
  { key: "courses", label: "我的课程", href: "/courses", icon: "📚" },
  { key: "grading", label: "作业批改", href: "/grading", icon: "📝" },
  { key: "analytics", label: "学习分析", href: "/analytics", icon: "📈" },
  { key: "settings", label: "设置", href: "/settings", icon: "⚙️" },
];

export function AppSidebar({ activeKey }: AppSidebarProps) {
  return (
    <aside className="w-56 border-r border-gray-200 bg-white">
      <nav className="flex flex-col gap-1 p-3">
        {menuItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              activeKey === item.key
                ? "bg-blue-50 font-medium text-blue-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
