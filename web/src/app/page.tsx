import Link from "next/link";
import { BaseLayout } from "@/layouts/BaseLayout";

const features = [
  {
    icon: "🎯",
    title: "智能辅导",
    desc: "基于 LLM 的实时问答，RAG 检索课程知识库，苏格拉底式引导教学",
    href: "/tutor",
  },
  {
    icon: "📝",
    title: "自动批改",
    desc: "AI 自动评阅主观题，给出评分、错因分析和改进建议",
    href: "/grading",
  },
  {
    icon: "📚",
    title: "课程管理",
    desc: "教师创建课程，内容自动导入 RAG 知识库，支持多学科接入",
    href: "/courses",
  },
  {
    icon: "📈",
    title: "学习分析",
    desc: "多维度学习数据可视化，薄弱点预警，数据驱动教学决策",
    href: "/analytics",
  },
];

const techStack = [
  { label: "Next.js 16", value: "前端框架" },
  { label: "React 19", value: "UI 库" },
  { label: "TypeScript", value: "类型安全" },
  { label: "Tailwind CSS 4", value: "样式方案" },
  { label: "FastAPI", value: "后端框架" },
  { label: "ChromaDB", value: "RAG 向量库" },
];

export default function Home() {
  return (
    <BaseLayout>
      {/* Hero */}
      <section className="flex flex-col items-center px-6 py-24 text-center">
        <h1 className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-5xl font-bold text-transparent">
          AI-Edu Online
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-600">
          基于 LLM + RAG 的开源在线教育平台，让每个学生都有 AI 学伴，让每位教师都有 AI 助教
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/tutor"
            className="rounded-xl bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
          >
            开始体验
          </Link>
          <a
            href="https://github.com/1v9999999999/ai-edu-online"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-gray-300 px-6 py-3 text-gray-700 transition-colors hover:bg-gray-50"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
          核心功能
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="group rounded-2xl border border-gray-200 p-6 transition-all hover:border-blue-300 hover:shadow-md"
            >
              <div className="mb-3 text-3xl">{f.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                {f.title}
              </h3>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
          技术栈
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {techStack.map((t) => (
            <div
              key={t.label}
              className="rounded-xl bg-gray-50 p-4 text-center"
            >
              <div className="font-semibold text-gray-900">{t.label}</div>
              <div className="text-xs text-gray-500">{t.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
        AI-Edu Online · MIT License ·{" "}
        <a
          href="https://github.com/1v9999999999/ai-edu-online"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-600"
        >
          GitHub
        </a>
      </footer>
    </BaseLayout>
  );
}
