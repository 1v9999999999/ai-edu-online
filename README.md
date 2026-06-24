# AI 辅助在线教育平台 (AI-Edu Online)

> 基于 AI 技术的在线教育平台，提供智能辅导、个性化学习路径、自动批改等功能。

## 核心功能

- 🎯 **智能辅导** — 基于 LLM 的实时问答辅导，支持多学科
- 📊 **个性化学习路径** — 根据学习者水平动态推荐学习内容
- 📝 **自动批改** — AI 自动评阅主观题，给出评分和反馈
- 📈 **学习分析** — 学习行为数据分析，可视化学习进度
- 🤖 **AI 助教** — 7x24 小时在线答疑，减轻教师负担

## 技术栈

| 层级 | 技术 |
|------|------|
| 后端 | Python 3.11+ / FastAPI |
| AI 引擎 | LLM (GPT-4 / 通义千问) + RAG |
| 数据库 | PostgreSQL + Redis |
| 前端 | React + TypeScript |
| 部署 | Docker + Nginx |

## 项目结构

```
ai-edu-online/
├── src/                # 源代码
│   ├── api/            # API 路由层
│   ├── core/           # 核心业务逻辑
│   ├── services/       # 外部服务集成
│   └── utils/          # 工具函数
├── tests/              # 测试用例
├── docs/               # 项目文档
├── configs/            # 配置文件
├── data/               # 数据文件
└── scripts/            # 运维脚本
```

## 快速开始

```bash
# 安装依赖
pip install -r requirements.txt

# 配置环境变量
cp configs/.env.example configs/.env
# 编辑 .env 填入 API Key 等

# 启动开发服务
python -m src.main
```

## License

MIT
