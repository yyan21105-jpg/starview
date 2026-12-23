// 精选项目的中文介绍和 GitHub 数据快照
const catalog = [
  {
    "id": "excalidraw/excalidraw",
    "category": "设计创意",
    "tags": [
      "手绘白板",
      "流程图"
    ],
    "summary": "一块能多人协作的在线白板，用手绘风格画流程图、思维导图和产品原型。",
    "points": [
      "拖动形状并用箭头连接，快速画出产品流程。",
      "分享房间链接，和同伴在同一张画布上实时协作。",
      "将画布导出为 PNG 或 SVG，也能保存源文件继续编辑。"
    ],
    "demo": "https://excalidraw.com",
    "stars": 137919,
    "forks": 16729,
    "language": "TypeScript",
    "updated": "2026-12-22",
    "license": "MIT",
    "home": "https://excalidraw.com",
    "description": "Virtual whiteboard for sketching hand-drawn like diagrams",
    "asOf": "2026-12-23"
  },
  {
    "id": "langgenius/dify",
    "category": "AI 工具",
    "tags": [
      "AI 应用",
      "工作流"
    ],
    "summary": "用拖拽的方式搭建 AI 应用，把大模型、知识库和工具串成自动化工作流。",
    "points": [
      "用节点连接输入、知识检索、模型调用和输出。",
      "导入自己的文档，让问答助手根据资料回答问题。",
      "把工作流发布为网页应用或 API，接入现有产品。"
    ],
    "demo": "",
    "stars": 163586,
    "forks": 25947,
    "language": "Python",
    "updated": "2026-12-23",
    "license": "NOASSERTION",
    "home": "https://dify.ai",
    "description": "Build Agentic workflows, RAG pipelines, with rich AI model and tool support on one collaborative workspace. Deploy on cloud, VPC, or self-hosted, so teams move from prototype to production without rebuilding the stack.",
    "asOf": "2026-12-23"
  },
  {
    "id": "louislam/uptime-kuma",
    "category": "开发工具",
    "tags": [
      "网站监控",
      "自托管"
    ],
    "summary": "自己搭建网站监控面板，实时查看服务状态、响应速度，宕机时及时收到通知。",
    "points": [
      "用 HTTP、TCP 或 Ping 定期检测服务是否可用。",
      "查看每项服务的响应时间曲线和可用率。",
      "为访客发布状态页，并设置服务异常时的通知渠道。"
    ],
    "demo": "",
    "stars": 95861,
    "forks": 8987,
    "language": "JavaScript",
    "updated": "2026-12-23",
    "license": "MIT",
    "home": "https://uptime.kuma.pet",
    "description": "A fancy self-hosted monitoring tool",
    "asOf": "2026-12-23"
  },
  {
    "id": "carbon-app/carbon",
    "category": "设计创意",
    "tags": [
      "代码美化",
      "截图工具"
    ],
    "summary": "把代码变成适合分享的精美图片，自定义字体、背景和配色，一键导出。",
    "points": [
      "粘贴代码，自动显示语法高亮。",
      "调整背景、字号、边距和窗口样式。",
      "导出为 PNG 或 SVG，用在博客和演示文稿中。"
    ],
    "demo": "https://carbon.now.sh",
    "stars": 36161,
    "forks": 1971,
    "language": "JavaScript",
    "updated": "2026-12-21",
    "license": "MIT",
    "home": "https://carbon.now.sh",
    "description": ":black_heart: Create and share beautiful images of your source code",
    "asOf": "2026-12-23"
  },
  {
    "id": "AppFlowy-IO/AppFlowy",
    "category": "效率提升",
    "tags": [
      "笔记",
      "项目管理"
    ],
    "summary": "在同一处整理笔记、团队文档和项目进度，用看板跟踪每一项任务。",
    "points": [
      "用内容块编排文字、图片和待办事项。",
      "把任务按进度分组，在看板上直接拖动。",
      "可以选择本地使用，也可以自行托管协作服务。"
    ],
    "demo": "",
    "stars": 80819,
    "forks": 6531,
    "language": "Dart",
    "updated": "2026-12-23",
    "license": "AGPL-3.0",
    "home": "https://appflowy.com",
    "description": "Bring projects, wikis, and teams together with AI. AppFlowy is the AI collaborative workspace where you achieve more without losing control of your data. The leading open source Notion alternative.",
    "asOf": "2026-12-23"
  },
  {
    "id": "krahets/hello-algo",
    "category": "学习资源",
    "tags": [
      "算法",
      "中文教程"
    ],
    "summary": "用动画和图解学数据结构与算法，边看步骤边运行代码，适合第一次学算法的人。",
    "points": [
      "通过动画观察排序、搜索和树的遍历过程。",
      "对照不同语言实现，理解同一个算法的写法。",
      "从复杂度分析开始，逐步学习常用数据结构。"
    ],
    "demo": "https://www.hello-algo.com/",
    "stars": 133545,
    "forks": 15599,
    "language": "Python",
    "updated": "2026-12-23",
    "license": "NOASSERTION",
    "home": "https://www.hello-algo.com",
    "description": "《Hello 算法》：动画图解、一键运行的数据结构与算法教程。支持简中、繁中、English、日本語，提供 Python, Java, C++, C, C#, JS, Go, Swift, Rust, Ruby, Kotlin, TS, Dart 等代码实现",
    "asOf": "2026-12-23"
  },
  {
    "id": "lobehub/lobehub",
    "category": "AI 工具",
    "tags": [
      "AI 助手",
      "智能体"
    ],
    "summary": "把多个 AI 助手放进同一个工作空间，一起查资料、整理知识和完成任务。",
    "points": [
      "为不同工作创建各有分工的智能体。",
      "在会话中组织资料，按主题保留讨论。",
      "配置模型服务和工具，组合出适合自己的助手。"
    ],
    "demo": "",
    "stars": 86866,
    "forks": 16482,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "license": "NOASSERTION",
    "home": "https://lobehub.com",
    "description": "🤯 LobeHub - Super-Agents on Your Team. Add super-agents to the chats your team already uses.They take on work by themselves and get better every week.",
    "asOf": "2026-12-23"
  },
  {
    "id": "drawdb-io/drawdb",
    "category": "设计创意",
    "tags": [
      "数据库",
      "可视化"
    ],
    "summary": "把数据库表和它们的关系画出来，再把设计直接转换成 SQL。",
    "points": [
      "点选字段类型、主键和约束。",
      "拖动连线，直观看到表之间的关联。",
      "支持导入和导出 SQL，方便把设计用于开发。"
    ],
    "demo": "https://drawdb.app/editor",
    "stars": 40527,
    "forks": 3405,
    "language": "JavaScript",
    "updated": "2026-12-19",
    "license": "AGPL-3.0",
    "home": "https://drawdb.app",
    "description": "Free, simple, and intuitive online database diagram editor and SQL generator.",
    "asOf": "2026-12-23"
  },
  {
    "id": "CorentinTh/it-tools",
    "category": "效率提升",
    "tags": [
      "工具箱",
      "格式转换"
    ],
    "summary": "在浏览器里格式化 JSON、转换时间戳、生成二维码，常用小工具随开随用。",
    "points": [
      "按工具名称检索，快速找到要用的转换器。",
      "在页面中直接输入数据，查看格式化或转换结果。",
      "可将这套工具部署在自己的服务器上。"
    ],
    "demo": "https://it-tools.tech",
    "stars": 41561,
    "forks": 5653,
    "language": "Vue",
    "updated": "2026-12-19",
    "license": "GPL-3.0",
    "home": "https://it-tools.tech",
    "description": "Collection of handy online tools for developers, with great UX. ",
    "asOf": "2026-12-23"
  },
  {
    "id": "microsoft/vscode",
    "category": "开发工具",
    "tags": [
      "编辑器",
      "编程"
    ],
    "summary": "把代码编辑、调试、终端和 Git 集成在同一个窗口里，支持多种编程语言。",
    "points": [
      "用命令面板和快速搜索在代码库中导航。",
      "设置断点，逐步检查变量和函数调用。",
      "仓库提供 Code - OSS 的源代码，微软发行版另有许可。"
    ],
    "demo": "https://vscode.dev/",
    "stars": 194690,
    "forks": 43502,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "license": "MIT",
    "home": "https://code.visualstudio.com",
    "description": "Visual Studio Code",
    "asOf": "2026-12-23"
  },
  {
    "id": "public-apis/public-apis",
    "category": "学习资源",
    "tags": [
      "API",
      "资源导航"
    ],
    "summary": "按主题整理的公开 API 清单，帮你给练手项目找到可用的数据源。",
    "points": [
      "按动物、地图、天气等主题查找服务。",
      "对照认证方式、HTTPS 和跨域支持选择接口。",
      "接入前查看提供方的最新配额、价格与使用条件。"
    ],
    "demo": "",
    "stars": 506014,
    "forks": 57654,
    "language": "Python",
    "updated": "2026-12-21",
    "license": "MIT",
    "home": "",
    "description": "A collective list of free APIs",
    "asOf": "2026-12-23"
  },
  {
    "id": "hoppscotch/hoppscotch",
    "category": "开发工具",
    "tags": [
      "接口调试",
      "API"
    ],
    "summary": "在浏览器里发送 API 请求，对照响应内容调试前后端接口。",
    "points": [
      "配置请求地址、请求头和参数。",
      "快速查看状态码、耗时和格式化后的响应。",
      "把常用请求存入集合，供后续测试使用。"
    ],
    "demo": "https://hoppscotch.io/",
    "stars": 81196,
    "forks": 6337,
    "language": "TypeScript",
    "updated": "2026-12-14",
    "license": "MIT",
    "home": "https://hoppscotch.io",
    "description": "Open-Source API Development Ecosystem • https://hoppscotch.io • Offline, On-Prem & Cloud • Web, Desktop & CLI • Open-Source Alternative to Postman, Insomnia",
    "asOf": "2026-12-23"
  }
];
