"use client";

import Link from "next/link";

const navItems = [
  { key: "home", label: "首页", href: "/" },
  { key: "tutor", label: "智能辅导", href: "/tutor" },
  { key: "courses", label: "课程", href: "/courses" },
  { key: "grading", label: "作业批改", href: "/grading" },
];

export function AppHeader() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-6">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-xl">🎓</span>
        <span className="text-lg font-bold text-gray-900">AI-Edu Online</span>
      </Link>
      <nav className="flex items-center gap-6">
        {navItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className="text-sm text-gray-600 transition-colors hover:text-blue-600"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button className="rounded-lg px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100">
          登录
        </button>
        <button className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700">
          注册
        </button>
      </div>
    </header>
  );
}
