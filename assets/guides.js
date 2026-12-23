// 按仓库全名匹配中文介绍，独立于热门排名。
const guides = {
  "codecrafters-io/build-your-own-x": {
    "title": "从零造一个程序",
    "summary": "跟着教程亲手写一个搜索引擎、数据库或小游戏，弄懂常用软件如何运作。",
    "who": "学过一点编程，想做第一个练手项目的人。",
    "start": "在目录里找游戏（Game）或网页服务器（Web Server），挑自己熟悉的语言，先跑通第一步。"
  },
  "sindresorhus/awesome": {
    "title": "按主题找好用的资源",
    "summary": "把各领域的优质资源清单汇集到一起。选一个主题，就能找到相关工具、教程和开源项目。",
    "who": "有具体需求，却不知道该搜哪个项目名的人。",
    "start": "比如想学 Python，先进入 Python 清单，再按网页开发、数据分析等用途挑工具。直接浏览即可，无需安装。"
  },
  "morluto/rea": {
    "title": "分析软件的工作原理",
    "summary": "让编程助手根据本地软件或录屏，分析某个功能如何运作并指出相关证据。",
    "who": "想理解已有软件行为的开发者。",
    "start": "选一段自己应用的操作录屏，先让助手梳理点击前后的变化。"
  },
  "freecodecamp/freecodecamp": {
    "title": "在线学编程",
    "summary": "通过分步课程、练习和小项目，学习网页开发、数学和计算机基础。",
    "who": "想边写边学的编程新手。",
    "start": "打开官网的课程目录，从响应式网页设计开始，在浏览器里写出第一个页面。"
  },
  "ebookfoundation/free-programming-books": {
    "title": "找免费编程书",
    "summary": "把免费编程书和学习资料按语言、技术主题整理好，方便找到中文教材。",
    "who": "希望低成本自学编程的读者。",
    "start": "进入中文书目，按 Python 等关键词定位章节，再点击书名在线阅读。"
  },
  "openclaw/openclaw": {
    "title": "个人 AI 助手",
    "summary": "把常用聊天工具接到个人助手上，让它根据消息调用工具、处理日常任务。",
    "who": "想通过聊天安排重复工作的人。",
    "start": "先看官网的入门指引，连接一个聊天渠道，试着让助手整理一份待办清单。"
  },
  "donnemartin/system-design-primer": {
    "title": "学习大型网站架构",
    "summary": "用图解和案例讲解网站如何应对大量访问，涵盖缓存、数据库和负载均衡。",
    "who": "准备系统设计面试或学习后端开发的人。",
    "start": "从短网址服务的设计题开始，先画自己的方案，再对照参考解答。"
  },
  "nilbuild/developer-roadmap": {
    "title": "开发者学习路线图",
    "summary": "把前端、后端等岗位需要学的知识画成路线图，每个知识点都能继续查资料。",
    "who": "想转行或不知道先学什么的人。",
    "start": "到官网选前端路线，从 HTML 节点开始，逐项标记学过的内容。"
  },
  "jwasham/coding-interview-university": {
    "title": "软件工程师自学计划",
    "summary": "用一份学习清单串起算法、数据结构、操作系统和面试练习。",
    "who": "准备应聘软件工程师的自学者。",
    "start": "找到数组和链表章节，读完材料后自己实现一次，再勾掉对应任务。"
  },
  "mattpocock/skills": {
    "title": "编程助手技能库",
    "summary": "把梳理需求、写测试和重构等工作拆成可复用的指令，交给 AI 编程助手执行。",
    "who": "想规范 AI 编程过程的开发者。",
    "start": "从技能目录选一个需求梳理技能，让助手先问清楚边界条件再动手。"
  },
  "awesome-selfhosted/awesome-selfhosted": {
    "title": "自建服务选型清单",
    "summary": "按用途收集能在自己服务器上运行的应用，包括网盘、相册、笔记和日历。",
    "who": "想搭家庭服务器或管理个人数据的人。",
    "start": "例如要存照片，先看相册分类，再比较各项目的演示、安装要求和维护情况。"
  },
  "obra/superpowers": {
    "title": "让 AI 按步骤开发",
    "summary": "让编程助手先讨论设计、拆分任务，再写代码、跑测试并检查结果。",
    "who": "希望减少 AI 改错代码的开发者。",
    "start": "选一个小功能，让助手先给出设计和验收条件，确认后再进入实现阶段。"
  },
  "vinta/awesome-python": {
    "title": "按用途找 Python 库",
    "summary": "把 Python 常用工具按网页、爬取数据、图像处理等用途整理在一起。",
    "who": "知道要实现什么功能，正在挑选 Python 库的人。",
    "start": "想处理照片时，找到图像处理分类，对照每个库的介绍和示例选择。"
  },
  "affaan-m/ecc": {
    "title": "改进 AI 编程流程",
    "summary": "为多种编程助手提供可复用的规划、测试、评审和记忆配置。",
    "who": "需要在多个项目里复用开发习惯的团队。",
    "start": "选自己用的助手，先试一项代码评审技能，查看它对小改动的反馈。"
  },
  "deepseek-ai/deepseek-harness": {
    "title": "搭建可扩展的 AI 助手",
    "summary": "用插件组合 AI 助手的功能，方便开发者替换工具或加入自己的处理步骤。",
    "who": "希望定制智能体运行方式的开发者。",
    "start": "先看仓库中的插件示例，了解输入输出，再搭一个最小流程。"
  },
  "practical-tutorials/project-based-learning": {
    "title": "跟着项目学编程",
    "summary": "按编程语言整理实战教程，可以跟着做出小游戏、网站和工具。",
    "who": "学完语法却不知道接下来做什么的新手。",
    "start": "在目录里选熟悉的语言，挑一个能看见成品的项目，按教程完成第一个版本。"
  },
  "996icu/996.icu": {
    "title": "了解程序员工时议题",
    "summary": "汇集围绕“早九点到晚九点、每周六天”工作制度的公开讨论和资料。",
    "who": "关注科技行业工作时间和劳动环境的读者。",
    "start": "先看中文说明了解项目缘起，再按目录阅读相关讨论。"
  },
  "nousresearch/hermes-agent": {
    "title": "会积累经验的 AI 助手",
    "summary": "让 AI 助手记录偏好、使用工具，并把重复任务整理成以后可复用的技能。",
    "who": "经常让 AI 处理同类任务的人。",
    "start": "用同一种格式整理两次会议纪要，观察助手能否复用上次的步骤。"
  },
  "trimstray/the-book-of-secret-knowledge": {
    "title": "开发运维工具手册",
    "summary": "把命令行技巧、速查表、在线工具和技术手册整理成可检索的目录。",
    "who": "常要查命令和排查服务问题的开发者。",
    "start": "用浏览器页内搜索找到所用工具，再看对应手册和命令示例。"
  },
  "torvalds/linux": {
    "title": "Linux 内核源码",
    "summary": "展示 Linux 如何管理内存、调度进程，以及如何让软件与硬件设备通信。",
    "who": "学习操作系统原理或开发设备驱动的人。",
    "start": "从文档目录 Documentation 入手，再对照内存管理目录 mm 阅读实现。"
  },
  "react/react": {
    "title": "用组件搭网页",
    "summary": "把页面拆成可重复使用的按钮、列表和表单，数据变化时自动更新界面。",
    "who": "想做交互式网站的前端开发者。",
    "start": "在官方教程里做一个点击计数器，观察数字如何随点击变化。"
  },
  "multica-ai/andrej-karpathy-skills": {
    "title": "编程助手行为指南",
    "summary": "用一份项目说明约束 AI 编程助手，提醒它讲清假设、控制改动范围并验证结果。",
    "who": "使用 Claude Code 协作写代码的人。",
    "start": "读一遍仓库中的 CLAUDE.md，选适合团队的规则加入项目说明。"
  },
  "anomalyco/opencode": {
    "title": "终端里的 AI 编程助手",
    "summary": "在项目目录里用自然语言提问，让助手读代码、修改文件并执行测试。",
    "who": "想直接在命令行里和 AI 协作的开发者。",
    "start": "按官网说明连接模型后，先问“首页从哪个文件开始渲染”，再核对答案。"
  },
  "thealgorithms/python": {
    "title": "用 Python 学算法",
    "summary": "用能阅读和运行的 Python 代码展示常见排序、搜索和数学算法。",
    "who": "学习 Python 或准备算法面试的人。",
    "start": "挑一个排序文件，用同一组数试两种算法，比较每一步的变化。"
  },
  "firecrawl/firecrawl": {
    "title": "把网页变成 AI 可读资料",
    "summary": "将网页提取成干净的正文或结构化数据，方便交给 AI 搜索和总结。",
    "who": "做知识库或网页资料整理的人。",
    "start": "选一个公开文档页面，试着提取正文，检查标题和列表是否保留。"
  },
  "dietrichgebert/ponytail": {
    "title": "让 AI 少写多余代码",
    "summary": "提示编程助手先寻找现成方案，减少重复实现和不必要的复杂度。",
    "who": "经常需要审查 AI 生成代码的人。",
    "start": "给助手一段重复逻辑，让它先检查项目里是否已有同类函数。"
  },
  "yt-dlp/yt-dlp": {
    "title": "命令行下载音视频",
    "summary": "从支持的网站保存音频、视频和字幕，可按需要选择清晰度或格式。",
    "who": "需要整理获准下载的媒体素材的人。",
    "start": "用自己的公开视频地址查看可用格式，再选择想保存的版本。"
  },
  "n8n-io/n8n": {
    "title": "自动串联应用和任务",
    "summary": "在画布上连起不同服务，让表单提交、数据整理和发通知自动完成。",
    "who": "经常在多个应用间复制粘贴的用户。",
    "start": "先跟着模板做一个收到表单后写入表格的工作流，用一条测试数据验证。"
  },
  "ossu/computer-science": {
    "title": "自学计算机科学",
    "summary": "把公开课程排成从入门到进阶的学习计划，覆盖编程、数学、系统和理论。",
    "who": "想系统学习计算机专业课程的人。",
    "start": "先看先修要求，选一门编程导论课，按周完成视频和作业。"
  },
  "digitalplatdev/freedomain": {
    "title": "域名与解析入门",
    "summary": "提供域名申请相关信息和 DNS 教程，帮助理解网址如何指向网站。",
    "who": "准备发布个人网站的新手。",
    "start": "先阅读当前申请条件和可用域名，再跟示例了解域名解析记录。"
  },
  "anthropics/skills": {
    "title": "AI 助手技能示例",
    "summary": "用现成示例展示如何把文档处理、设计和其他重复任务写成 AI 可复用的技能。",
    "who": "想给 AI 助手增加固定工作流程的人。",
    "start": "打开一个技能文件夹，阅读 SKILL.md，先看触发条件和输入要求。"
  },
  "vuejs/vue": {
    "title": "维护 Vue 2 网页",
    "summary": "Vue 第二代框架的源码，帮助开发者用组件和数据绑定维护交互式网页。",
    "who": "需要维护 Vue 2 老项目的开发者。",
    "start": "先确认项目依赖版本。新学 Vue 3 可以搜索 vuejs/core。"
  },
  "stablyai/orca": {
    "title": "管理多个 AI 助手",
    "summary": "把不同机器上的编程助手集中管理，分派任务并查看执行进度和代码改动。",
    "who": "同时推进多个开发任务的团队。",
    "start": "先接入一个助手，分派一个小问题，回到任务页检查修改记录。"
  },
  "massgravel/microsoft-activation-scripts": {
    "title": "微软产品激活脚本",
    "summary": "收集 Windows 和 Office 激活相关脚本及技术说明。",
    "who": "需要了解项目范围和系统许可状态的读者。",
    "start": "先查看项目说明和支持版本，系统当前的授权状态可以在 Windows 设置的激活页面查看。"
  },
  "microsoft/markitdown": {
    "title": "把文档转换为 Markdown",
    "summary": "从 PDF、演示文稿和办公文档中提取文字与结构，方便整理笔记或交给 AI。",
    "who": "经常整理多种格式资料的人。",
    "start": "拿一份公开的演示文稿试转，检查标题、段落和表格是否完整。"
  },
  "avelino/awesome-go": {
    "title": "查找 Go 开发工具",
    "summary": "按数据库、网络、测试等用途汇集 Go 语言的框架、程序库和工具。",
    "who": "正在为 Go 项目选技术方案的人。",
    "start": "找到需要的功能分类，对照几个候选库的示例和文档。"
  },
  "tensorflow/tensorflow": {
    "title": "训练机器学习模型",
    "summary": "提供构建、训练和部署机器学习模型的工具，可用于图片分类和预测等任务。",
    "who": "想把机器学习模型用到应用里的开发者。",
    "start": "从官方入门教程中的图像分类示例开始，观察模型如何识别不同图片。"
  },
  "521xueweihan/hellogithub": {
    "title": "中文开源项目月刊",
    "summary": "用中文介绍适合入门的 GitHub 项目，配有使用场景和效果展示。",
    "who": "想找有趣软件和练手项目的中文读者。",
    "start": "打开最新一期，按兴趣浏览工具和教程，点项目名进入原仓库。"
  },
  "trekhleb/javascript-algorithms": {
    "title": "用 JavaScript 学算法",
    "summary": "通过 JavaScript 实现、讲解和示例说明常见数据结构和算法。",
    "who": "想通过前端语言学算法的人。",
    "start": "先读二分查找的说明，再用一个有序数组逐步验证查找范围。"
  },
  "ultraworkers/claw-code": {
    "title": "观察 AI 如何维护项目",
    "summary": "把一个由 AI 助手持续维护的 Rust 代码库作为展品，展示自动开发过程。",
    "who": "研究 AI 协作和软件维护方式的读者。",
    "start": "先读项目定位，再对照提交历史观察助手如何规划、修改和验证。"
  },
  "ohmyzsh/ohmyzsh": {
    "title": "定制命令行终端",
    "summary": "用主题和插件配置 Zsh 终端，让 Git 状态、命令补全和快捷操作更顺手。",
    "who": "日常使用 Zsh 的用户。",
    "start": "在主题目录挑一种提示符样式，再看常用插件的功能。"
  },
  "ollama/ollama": {
    "title": "在电脑上运行大模型",
    "summary": "管理和运行语言模型，让你在本机聊天，或把模型接入自己的应用。",
    "who": "想试用本地 AI 模型的用户。",
    "start": "先根据电脑内存选一个小模型，按官网说明运行后问一个简单问题。"
  },
  "significant-gravitas/autogpt": {
    "title": "组合 AI 工作任务",
    "summary": "把资料调研、内容整理等步骤组合为可重复执行的 AI 工作流程。",
    "who": "需要自动处理多步任务的用户。",
    "start": "选一个调研模板，用一个具体问题测试每步输出。"
  },
  "jackfrued/python-100-days": {
    "title": "每天一课学 Python",
    "summary": "按学习进度整理 Python 基础、案例和练习，逐步过渡到实际开发。",
    "who": "第一次接触 Python 的中文读者。",
    "start": "从第一天的环境设置开始，亲手运行示例并修改一个参数。"
  },
  "cyc2018/cs-notes": {
    "title": "计算机面试笔记",
    "summary": "用中文整理算法、操作系统、网络、数据库和系统设计常见考点。",
    "who": "准备技术面试的学生和求职者。",
    "start": "选一项薄弱知识点，先自己回答，再对照笔记补缺。"
  },
  "getify/you-dont-know-js": {
    "title": "深入理解 JavaScript",
    "summary": "用系列书籍和代码示例解释作用域、闭包、类型等容易混淆的语言机制。",
    "who": "已经会写基础 JavaScript 的人。",
    "start": "选择一个版本，从作用域章节开始，在浏览器控制台验证示例。"
  },
  "flutter/flutter": {
    "title": "跨平台应用开发",
    "summary": "用一套 Dart 代码构建手机、网页和桌面应用，复用界面组件和业务逻辑。",
    "who": "想同时开发多个平台应用的人。",
    "start": "从官方计数器示例开始，改一个按钮，观察页面实时更新。"
  },
  "f/prompts.chat": {
    "title": "查找 AI 提示词",
    "summary": "按使用场景收集可以直接改写的提示词，帮助 AI 完成写作、学习和开发任务。",
    "who": "不知道如何向 AI 描述需求的用户。",
    "start": "选一条写作提示词，把目标读者和材料换成自己的，再比较回答。"
  },
  "msitarzewski/agency-agents": {
    "title": "按岗位挑选 AI 助手",
    "summary": "把设计、开发、市场等岗位的职责写成 AI 角色说明，让助手分工处理任务。",
    "who": "需要多种专业视角的小团队。",
    "start": "先选一位前端角色，给出具体页面需求，检查它提出的实现计划。"
  },
  "github/gitignore": {
    "title": "让 Git 忽略无关文件",
    "summary": "提供不同语言和开发工具的忽略规则，避免把临时文件和编译产物上传到仓库。",
    "who": "第一次发布项目或整理代码库的开发者。",
    "start": "例如写 Python 时，打开 Python.gitignore，把需要的规则复制到项目根目录的 .gitignore。"
  },
  "twbs/bootstrap": {
    "title": "快速搭响应式网页",
    "summary": "用现成的页面网格、导航和按钮组件，搭建适配手机和电脑的网页。",
    "who": "想快速做网页原型的前端初学者。",
    "start": "从官网复制一个导航栏示例，缩窄窗口观察菜单如何折叠。"
  },
  "huggingface/transformers": {
    "title": "调用预训练 AI 模型",
    "summary": "用统一的代码接口加载文本、图片和语音模型，完成分类、问答和生成等任务。",
    "who": "希望在程序中调用开源模型的开发者。",
    "start": "选一个小型文本分类示例，替换输入句子，查看模型给出的标签。"
  },
  "nextlevelbuilder/ui-ux-pro-max-skill": {
    "title": "让 AI 设计应用界面",
    "summary": "把配色、字体、布局和交互建议提供给编程助手，帮助它设计网页和应用。",
    "who": "想用 AI 做产品原型的人。",
    "start": "给出产品用途和目标用户，让助手先做一版首页设计方案。"
  },
  "clash-verge-rev/clash-verge-rev": {
    "title": "图形化网络配置工具",
    "summary": "通过桌面界面管理网络代理配置、切换规则并查看连接状态。",
    "who": "需要管理多套网络配置的用户。",
    "start": "在项目说明中找到适合自己系统的版本，再查看配置管理界面。"
  },
  "automatic1111/stable-diffusion-webui": {
    "title": "用网页生成图片",
    "summary": "通过浏览器操作 Stable Diffusion 模型，可根据文字生成图片，也可修改已有图片。",
    "who": "希望在本机试用 AI 绘画的人。",
    "start": "先确认硬件要求和可用模型，从简单的文字生成图片示例开始。"
  },
  "graphify-labs/graphify": {
    "title": "画出项目知识图谱",
    "summary": "从代码、文档和数据库结构中提取关联，帮助理解一个功能牵涉哪些文件。",
    "who": "刚接手大型代码库的开发者。",
    "start": "先对一个小项目生成关系图，再从入口文件追踪它依赖的模块。"
  },
  "farion1231/cc-switch": {
    "title": "切换 AI 编程工具配置",
    "summary": "在桌面应用里集中管理多种编程助手的模型服务与配置，减少手动改文件。",
    "who": "常在不同编程助手间切换的人。",
    "start": "选择一个已使用的助手，先核对当前配置和可切换的服务。"
  },
  "jlevy/the-art-of-command-line": {
    "title": "命令行速查手册",
    "summary": "用短例子讲解终端里如何查找文件、处理文本和组合常用命令。",
    "who": "想提高终端操作效率的新手。",
    "start": "选择中文版，从搜索文件和查看文本的例子开始练习。"
  },
  "open-webui/open-webui": {
    "title": "给 AI 模型装聊天界面",
    "summary": "把本地或在线模型接到浏览器聊天界面，集中管理会话和资料。",
    "who": "希望拥有私人 AI 聊天页面的人。",
    "start": "连接一个已有模型，发送测试问题，再尝试基于文档提问。"
  },
  "anthropics/claude-code": {
    "title": "在项目里和 AI 结对编程",
    "summary": "让 Claude 在终端里理解代码库、解答问题、修改代码并运行测试。",
    "who": "希望用自然语言协助开发的程序员。",
    "start": "从一个熟悉的小项目开始，请它解释启动流程并列出相关文件。"
  },
  "snailclimb/javaguide": {
    "title": "中文后端学习指南",
    "summary": "整理 Java、数据库、并发和系统设计等知识，配有常见面试问题。",
    "who": "准备后端开发面试的中文读者。",
    "start": "从 Java 基础目录挑一个主题，用自己的话回答后对照讲解。"
  },
  "genymobile/scrcpy": {
    "title": "电脑控制安卓手机",
    "summary": "把手机屏幕投到电脑上，用鼠标和键盘操作手机，也可以录制演示。",
    "who": "需要演示手机操作或测试安卓应用的人。",
    "start": "查看对应系统的连接说明，用数据线连接手机并在手机端确认调试授权。"
  },
  "langflow-ai/langflow": {
    "title": "拖拽搭建 AI 工作流",
    "summary": "把模型、提示词和数据源拖到画布上，连接成可运行的问答或自动化应用。",
    "who": "想直观看到 AI 各步骤如何协作的人。",
    "start": "从聊天模板开始，连接一个模型，输入问题并检查返回内容。"
  },
  "github/spec-kit": {
    "title": "先写需求再让 AI 开发",
    "summary": "把功能需求整理成规格说明、实现计划和可逐项完成的任务。",
    "who": "希望 AI 编程过程更可控的团队。",
    "start": "拿“添加收藏按钮”做例子，先写用户操作和预期结果，再拆成任务。"
  },
  "comfy-org/comfyui": {
    "title": "用节点搭建生成图像流程",
    "summary": "把模型加载、提示词、采样和图片输出连成流程，每一步都可单独调整。",
    "who": "想精细控制 AI 图像生成的人。",
    "start": "打开一个基础工作流，改动提示词，比较前后两张输出图。"
  },
  "langchain-ai/langchain": {
    "title": "开发能用工具的 AI 助手",
    "summary": "把语言模型、外部工具和对话上下文接起来，开发问答助手和多步任务。",
    "who": "在应用中加入 AI 功能的开发者。",
    "start": "先做一个能调用计算器的助手，观察它何时选择工具。"
  },
  "harry0703/moneyprinterturbo": {
    "title": "根据主题制作短视频",
    "summary": "输入主题后，自动组织文案、配音、字幕和画面，生成短视频。",
    "who": "想快速制作短视频初稿的内容创作者。",
    "start": "用一个简单主题试做短片，逐项核对文案、素材和字幕。"
  },
  "shubhamsaboo/awesome-llm-apps": {
    "title": "AI 应用实战案例",
    "summary": "按场景收集 AI 助手和知识库问答应用的示例代码，便于学习和改造。",
    "who": "想从实际例子学 AI 开发的人。",
    "start": "挑一个文档问答案例，先看所需服务，再用一份示例文档测试。"
  },
  "airbnb/javascript": {
    "title": "统一 JavaScript 写法",
    "summary": "用正反代码示例说明命名、变量声明、函数和模块该如何写得一致。",
    "who": "希望团队代码风格统一的开发者。",
    "start": "先读变量声明章节，在自己的代码中找一个可以改进的例子。"
  },
  "iptv-org/iptv": {
    "title": "查找网络电视频道",
    "summary": "按国家、语言和类别整理公开的网络电视频道与播放列表。",
    "who": "想按语言或地区浏览频道的人。",
    "start": "在目录中选一个地区，查看对应频道和播放列表说明。"
  },
  "ripienaar/free-for-dev": {
    "title": "查找免费的开发服务",
    "summary": "整理提供免费额度的托管、数据库、监控和开发服务，便于估算小项目成本。",
    "who": "准备上线个人项目的开发者。",
    "start": "比如想部署静态网页，先找托管分类，再到服务商官网核对最新额度。"
  },
  "garrytan/gstack": {
    "title": "让 AI 参与代码验收",
    "summary": "为编程助手提供代码评审、网页测试和发布前检查等流程。",
    "who": "准备上线功能的独立开发者或团队。",
    "start": "选一个刚完成的网页功能，让助手按用户操作步骤检查结果。"
  },
  "x1xhlol/system-prompts-and-models-of-ai-tools": {
    "title": "研究 AI 工具的指令设计",
    "summary": "汇集社区整理的 AI 工具指令与模型资料，便于比较不同助手的行为约定。",
    "who": "研究提示词结构和产品交互的读者。",
    "start": "选两份资料，对照它们如何描述任务目标和输出格式，并核对来源。"
  },
  "voltagent/awesome-design-md": {
    "title": "网页设计规范样例",
    "summary": "汇集用 Markdown 描述的品牌配色、字体和组件规范，供设计或编程助手参考。",
    "who": "希望统一网页视觉风格的开发者。",
    "start": "挑一份规范，查看它如何记录字号、间距和按钮状态，写出自己的版本。"
  },
  "vercel/next.js": {
    "title": "用 React 搭建网站",
    "summary": "提供页面路由、服务端渲染和数据读取能力，可用来做博客、官网或完整网站。",
    "who": "已了解 React，想上线网站的开发者。",
    "start": "从官方入门示例创建首页，再加一个能通过链接打开的文章页。"
  },
  "yangshun/tech-interview-handbook": {
    "title": "编程面试备考手册",
    "summary": "按备考阶段整理算法题、答题策略和面试准备资料。",
    "who": "复习时间有限的软件工程师。",
    "start": "按剩余时间选学习计划，从数组题开始记录解题思路。"
  },
  "microsoft/powertoys": {
    "title": "增强 Windows 桌面功能",
    "summary": "提供窗口分区、批量改名、取色和快捷启动等小工具。",
    "who": "想提高 Windows 日常操作效率的人。",
    "start": "例如要同时看文档和代码，先打开窗口布局工具 FancyZones，设定左右分区。"
  },
  "ytdl-org/youtube-dl": {
    "title": "用命令保存在线视频",
    "summary": "在终端里通过网址保存支持站点上的视频，可选择格式和输出文件名。",
    "who": "需要批量整理获准下载的视频的人。",
    "start": "从自己发布的视频开始，查看项目说明中的格式选项。"
  },
  "ggml-org/llama.cpp": {
    "title": "在本地运行语言模型",
    "summary": "用 C 和 C++ 实现语言模型推理，让电脑利用处理器或显卡生成文本。",
    "who": "想在本机部署模型并调整性能的人。",
    "start": "先选与设备内存匹配的小型 GGUF 模型，试跑一次文本生成。"
  },
  "openai/codex": {
    "title": "在终端里用 Codex 编程",
    "summary": "让 AI 在本地项目里阅读文件、编写代码、执行测试和解释改动。",
    "who": "希望用自然语言协作写程序的人。",
    "start": "进入自己的项目，让 Codex 先解释目录结构，再交给它一个小改动。"
  },
  "golang/go": {
    "title": "Go 语言源码与工具",
    "summary": "包含 Go 编译器、标准库和工具链，可研究 Go 程序如何编译和运行。",
    "who": "学习 Go 或想阅读标准库源码的人。",
    "start": "从官方入门教程运行第一个程序，再查看 fmt 包怎样输出文字。"
  },
  "rustdesk/rustdesk": {
    "title": "远程操作另一台电脑",
    "summary": "在获得授权后远程查看和控制另一台设备的桌面，可以自行搭建连接服务。",
    "who": "需要远程协助家人或维护自己设备的人。",
    "start": "在两台自己的设备上查看连接说明，先试一次需要对方确认的远程协助。"
  },
  "labuladong/fucking-algorithm": {
    "title": "按题型学算法",
    "summary": "用中文拆解算法题背后的通用思路，帮助识别双指针、回溯、动态规划等题型。",
    "who": "想摆脱背答案式刷题的人。",
    "start": "从一个双指针例题开始，再换道相似题尝试复用解法。"
  },
  "debpalash/voicestudio": {
    "title": "本地语音制作工作台",
    "summary": "在本机组织语音合成和音色设计任务，用文字制作配音。",
    "who": "需要为作品制作旁白的创作者。",
    "start": "查看硬件和模型要求，用内置示例音色朗读一句话。"
  },
  "leonxlnx/taste-skill": {
    "title": "指导 AI 做网页视觉设计",
    "summary": "用设计方向、参考素材和浏览器检查步骤，引导 AI 改善网页布局及视觉效果。",
    "who": "想让 AI 生成的网页更符合自己风格的人。",
    "start": "先说明页面用途和喜欢的风格，再让助手检查手机与电脑上的实际效果。"
  },
  "shadcn-ui/ui": {
    "title": "可修改的网页组件库",
    "summary": "把按钮、对话框和表单等组件的代码放进自己的项目，方便按需调整样式。",
    "who": "希望掌控页面组件源码的开发者。",
    "start": "先看官网的对话框演示，再将组件加入项目并改成自己的文案。"
  },
  "pbakaus/impeccable": {
    "title": "让 AI 评审网页设计",
    "summary": "用一组设计指令检查页面的字体、布局和层次，并给出具体改进建议。",
    "who": "想改进现有页面的设计师和开发者。",
    "start": "挑一个页面，先让助手指出最影响阅读的三个问题，再逐项调整。"
  },
  "chalarangelo/30-seconds-of-code": {
    "title": "短篇编程技巧",
    "summary": "用短文和代码片段解释常见编程问题，方便快速查阅。",
    "who": "喜欢用小例子学习的程序员。",
    "start": "选一个数组或字符串处理例子，把输入换成自己的数据看看结果。"
  },
  "hack-with-github/awesome-hacking": {
    "title": "信息安全学习目录",
    "summary": "按主题收集安全研究、工具文档和学习资源的链接。",
    "who": "学习信息安全基础和防护知识的读者。",
    "start": "先从基础知识和防护相关分类挑选阅读材料。"
  },
  "earendil-works/pi": {
    "title": "开发 AI 助手的工具箱",
    "summary": "提供模型调用、任务循环和终端交互等组件，方便组合自己的编程助手。",
    "who": "希望自己开发智能体的程序员。",
    "start": "从最小模型调用示例看起，再了解助手如何接收任务并返回结果。"
  },
  "juliusbrussee/caveman": {
    "title": "精简 AI 助手的回答",
    "summary": "通过指令调整 AI 编程助手的表达方式，减少冗长回复和重复说明。",
    "who": "希望节省阅读时间和模型用量的人。",
    "start": "用同一个编程问题对比启用前后的回复长度和信息完整度。"
  },
  "kubernetes/kubernetes": {
    "title": "管理多台服务器上的应用",
    "summary": "自动安排容器运行位置、维护副本数量，并在服务更新时逐步替换旧版本。",
    "who": "需要部署和维护多服务应用的团队。",
    "start": "先用本地测试环境部署一个网页服务，再试着把副本数从一个改为两个。"
  },
  "react/react-native": {
    "title": "用 React 开发手机应用",
    "summary": "用 React 组件编写安卓和 iOS 应用，在两个平台之间复用大部分界面逻辑。",
    "who": "想从网页开发转向移动应用的开发者。",
    "start": "从官网的在线示例开始，修改一段文字并观察手机预览。"
  },
  "tauricresearch/tradingagents": {
    "title": "多角色金融研究实验",
    "summary": "模拟多个 AI 角色分工阅读市场资料、交换观点并汇总研究结果。",
    "who": "研究多智能体协作流程的开发者。",
    "start": "从示例报告看起，追踪不同角色引用了什么信息以及怎样形成结论。"
  },
  "addyosmani/agent-skills": {
    "title": "AI 软件工程技能集",
    "summary": "把规划、开发、测试和代码评审的做法整理为 AI 编程助手可使用的技能。",
    "who": "希望在多个项目中复用开发流程的人。",
    "start": "先选一项测试相关技能，在一个已知问题上观察它能否找出遗漏。"
  },
  "vuejs/core": {
    "title": "开发交互式网页",
    "summary": "Vue 3 把界面拆成组件，数据改变时自动更新网页上的文字、表格和按钮。",
    "who": "学习前端或搭建网页应用的人。",
    "start": "打开官网中文教程，在交互示例中修改一条消息，看页面如何变化。"
  },
  "axios/axios": {
    "title": "让网页读写接口数据",
    "summary": "帮助网页或服务器发送网络请求，比如从 GitHub 获取一个项目的收藏数。",
    "who": "需要连接网页与后端服务的开发者。",
    "start": "先试一次读取公开接口的请求，在返回结果里找到想显示的字段。"
  },
  "vitejs/vite": {
    "title": "快速预览和打包网站",
    "summary": "在电脑上启动网页开发服务，保存代码后立即查看效果，完成后打包发布。",
    "who": "开发前端网站和应用的人。",
    "start": "从官网的基础模板开始，修改首页文字并查看效果。"
  },
  "facebook/react": {
    "title": "用组件搭网页",
    "summary": "把页面拆成可重复使用的按钮、列表和表单，数据变化时自动更新界面。",
    "who": "想做交互式网站的前端开发者。",
    "start": "在官方教程里做一个点击计数器，观察数字如何随点击变化。"
  }
};

// 在线服务不可用时显示的 GitHub 数据快照。
const popularSnapshot = [
  {
    "id": "codecrafters-io/build-your-own-x",
    "stars": 570699,
    "forks": 53201,
    "language": "Markdown",
    "updated": "2026-12-22",
    "home": "https://codecrafters.io",
    "description": "Master programming by recreating your favorite technologies from scratch.",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "sindresorhus/awesome",
    "stars": 557213,
    "forks": 39273,
    "language": "",
    "updated": "2026-09-02",
    "home": "",
    "description": "😎 Awesome lists about all kinds of interesting topics [NOTE: Pull requests are temporarily disabled until I have a chance to catch up with the existing ones]",
    "license": "CC0-1.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "morluto/rea",
    "stars": 508459,
    "forks": 121128,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://rea.tools",
    "description": "Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "public-apis/public-apis",
    "stars": 506017,
    "forks": 57656,
    "language": "Python",
    "updated": "2026-12-21",
    "home": "https://APILayer.com/?utm_source=Github&utm_medium=Referral&utm_campaign=Public-apis-repo",
    "description": "A collective list of free APIs",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "freeCodeCamp/freeCodeCamp",
    "stars": 460518,
    "forks": 46922,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://contribute.freecodecamp.org",
    "description": "freeCodeCamp.org's open-source codebase and curriculum. Learn math, programming, and computer science for free.",
    "license": "BSD-3-Clause",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "EbookFoundation/free-programming-books",
    "stars": 404220,
    "forks": 67394,
    "language": "Python",
    "updated": "2026-12-21",
    "home": "https://ebookfoundation.github.io/free-programming-books/",
    "description": ":books: Freely available programming books",
    "license": "CC-BY-4.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "openclaw/openclaw",
    "stars": 396657,
    "forks": 83272,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://openclaw.ai",
    "description": "The AI that really does things. Any OS. Any Platform. The lobster way. 🦞 ",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "donnemartin/system-design-primer",
    "stars": 381236,
    "forks": 59592,
    "language": "Python",
    "updated": "2026-09-15",
    "home": "",
    "description": "Learn how to design large-scale systems. Prep for the system design interview.  Includes Anki flashcards.",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "nilbuild/developer-roadmap",
    "stars": 374432,
    "forks": 45537,
    "language": "TypeScript",
    "updated": "2026-12-22",
    "home": "https://roadmap.sh",
    "description": "Interactive roadmaps, guides and other educational content to help developers grow in their careers.",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "jwasham/coding-interview-university",
    "stars": 366058,
    "forks": 85239,
    "language": "",
    "updated": "2026-11-07",
    "home": "",
    "description": "A complete computer science study plan to become a software engineer.",
    "license": "CC-BY-SA-4.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "mattpocock/skills",
    "stars": 355861,
    "forks": 30140,
    "language": "Shell",
    "updated": "2026-12-23",
    "home": "https://aihero.dev/skills",
    "description": "Skills for Real Engineers. Straight from my .agents directory.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "awesome-selfhosted/awesome-selfhosted",
    "stars": 349007,
    "forks": 16248,
    "language": "",
    "updated": "2026-12-20",
    "home": "https://awesome-selfhosted.net/",
    "description": "A list of Free Software network services and web applications which can be hosted on your own servers",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "obra/superpowers",
    "stars": 342648,
    "forks": 30344,
    "language": "Shell",
    "updated": "2026-12-18",
    "home": "",
    "description": "An agentic skills framework & software development methodology that works.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "vinta/awesome-python",
    "stars": 341916,
    "forks": 29291,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://awesome-python.com/",
    "description": "The definitive list that answers \"I want to do X in Python, which tool should I use?\"",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "affaan-m/ECC",
    "stars": 327187,
    "forks": 47743,
    "language": "JavaScript",
    "updated": "2026-12-23",
    "home": "https://ecc.tools",
    "description": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "deepseek-ai/deepseek-harness",
    "stars": 299090,
    "forks": 37708,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://deepseek.com/harness",
    "description": "DeepSeek Harness: Everything is a Plugin.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "practical-tutorials/project-based-learning",
    "stars": 292120,
    "forks": 36968,
    "language": "Python",
    "updated": "2026-12-21",
    "home": "",
    "description": "Curated list of project-based tutorials",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "996icu/996.ICU",
    "stars": 277190,
    "forks": 20561,
    "language": "",
    "updated": "2025-08-22",
    "home": "https://996.icu",
    "description": "Repo for counting stars and contributing. Press F to pay respect to glorious developers.",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "NousResearch/hermes-agent",
    "stars": 275621,
    "forks": 63080,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://hermesagent.com",
    "description": "The agent that grows with you",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "trimstray/the-book-of-secret-knowledge",
    "stars": 268164,
    "forks": 15187,
    "language": "",
    "updated": "2024-11-19",
    "home": "",
    "description": "A collection of inspiring lists, manuals, cheatsheets, blogs, hacks, one-liners, cli/web tools and more.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "torvalds/linux",
    "stars": 257719,
    "forks": 66829,
    "language": "C",
    "updated": "2026-12-22",
    "home": "",
    "description": "Linux kernel source tree",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "react/react",
    "stars": 251606,
    "forks": 51943,
    "language": "JavaScript",
    "updated": "2026-12-23",
    "home": "https://react.dev",
    "description": "The library for web and native user interfaces.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "multica-ai/andrej-karpathy-skills",
    "stars": 242787,
    "forks": 24171,
    "language": "",
    "updated": "2026-04-20",
    "home": "",
    "description": "A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "anomalyco/opencode",
    "stars": 235499,
    "forks": 32471,
    "language": "Rust",
    "updated": "2026-12-23",
    "home": "https://opencode.ai",
    "description": "The open source coding agent.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "TheAlgorithms/Python",
    "stars": 226941,
    "forks": 51403,
    "language": "Python",
    "updated": "2026-12-22",
    "home": "https://thealgorithms.github.io/Python/",
    "description": "All Algorithms implemented in Python",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "firecrawl/firecrawl",
    "stars": 223291,
    "forks": 11643,
    "language": "TypeScript",
    "updated": "2026-12-22",
    "home": "https://firecrawl.dev",
    "description": "Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your agents to the web, and to Alexandria, our library of everything else.",
    "license": "AGPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "DietrichGebert/ponytail",
    "stars": 218591,
    "forks": 12930,
    "language": "JavaScript",
    "updated": "2026-12-14",
    "home": "https://ponytail.dev",
    "description": "Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "yt-dlp/yt-dlp",
    "stars": 217717,
    "forks": 19327,
    "language": "Python",
    "updated": "2026-12-22",
    "home": "https://discord.gg/H5MNcFW63r",
    "description": "A feature-rich command-line audio/video downloader",
    "license": "Unlicense",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "n8n-io/n8n",
    "stars": 215037,
    "forks": 61947,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://n8n.io",
    "description": "Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "ossu/computer-science",
    "stars": 213938,
    "forks": 26590,
    "language": "HTML",
    "updated": "2026-12-09",
    "home": "https://cs.ossu.dev",
    "description": "🎓 Path to a free self-taught education in Computer Science!",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "DigitalPlatDev/FreeDomain",
    "stars": 212124,
    "forks": 4750,
    "language": "Markdown",
    "updated": "2026-08-12",
    "home": "https://dashboard.digitalplat.org",
    "description": "Free domain registration and practical DNS learning resources for everyone.",
    "license": "AGPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "anthropics/skills",
    "stars": 211132,
    "forks": 24646,
    "language": "Python",
    "updated": "2026-12-22",
    "home": "",
    "description": "Public repository for Agent Skills",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "vuejs/vue",
    "stars": 210598,
    "forks": 33546,
    "language": "TypeScript",
    "updated": "2024-10-10",
    "home": "http://v2.vuejs.org",
    "description": "This is the repo for Vue 2. For Vue 3, go to https://github.com/vuejs/core",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "stablyai/orca",
    "stars": 206822,
    "forks": 13429,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://orca.dev",
    "description": "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, mobile and remote runtime.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "massgravel/Microsoft-Activation-Scripts",
    "stars": 204308,
    "forks": 19132,
    "language": "Batchfile",
    "updated": "2026-11-11",
    "home": "https://massgrave.dev",
    "description": "Open-source Windows and Office activator featuring HWID, Ohook, TSforge, and Online KMS activation methods, along with advanced troubleshooting.",
    "license": "GPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "microsoft/markitdown",
    "stars": 203867,
    "forks": 15672,
    "language": "Python",
    "updated": "2026-12-14",
    "home": "",
    "description": "Python tool for converting files and office documents to Markdown.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "avelino/awesome-go",
    "stars": 201301,
    "forks": 13898,
    "language": "Go",
    "updated": "2026-12-23",
    "home": "https://awesome-go.com",
    "description": "A curated list of awesome Go frameworks, libraries and software",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "tensorflow/tensorflow",
    "stars": 200327,
    "forks": 76837,
    "language": "C++",
    "updated": "2026-12-23",
    "home": "https://tensorflow.org",
    "description": "An Open Source Machine Learning Framework for Everyone",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "521xueweihan/HelloGitHub",
    "stars": 197392,
    "forks": 13592,
    "language": "Python",
    "updated": "2026-11-27",
    "home": "https://hellogithub.com",
    "description": ":octocat: 分享 GitHub 上有趣、入门级的开源项目。Share interesting, entry-level open source projects on GitHub.",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "trekhleb/javascript-algorithms",
    "stars": 196790,
    "forks": 30947,
    "language": "JavaScript",
    "updated": "2026-07-26",
    "home": "",
    "description": "📝 Algorithms and data structures implemented in JavaScript with explanations and links to further readings",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "microsoft/vscode",
    "stars": 194691,
    "forks": 43502,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://code.visualstudio.com",
    "description": "Visual Studio Code",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "ultraworkers/claw-code",
    "stars": 194154,
    "forks": 106473,
    "language": "Rust",
    "updated": "2026-12-23",
    "home": "",
    "description": "An agent-managed museum exhibit, built in Rust with Gajae-Code / LazyCodex — developed and maintained with no human intervention.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "ohmyzsh/ohmyzsh",
    "stars": 191513,
    "forks": 26502,
    "language": "Shell",
    "updated": "2026-12-22",
    "home": "https://ohmyz.sh",
    "description": "🙃 A delightful, community-driven framework for managing your zsh configuration. Built by 2,600+ contributors, with hundreds of plugins (git, rails, laravel, node, python, docker, kubectl, aws, and more), themes to spice up your terminal, and automatic updates to keep your command line feeling like home.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "ollama/ollama",
    "stars": 191157,
    "forks": 19838,
    "language": "Go",
    "updated": "2026-12-23",
    "home": "https://ollama.com",
    "description": "Get up and running with Inkling, Kimi, GLM, MiniMax, DeepSeek, gpt-oss, Qwen, Gemma and other models.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Significant-Gravitas/AutoGPT",
    "stars": 188683,
    "forks": 45763,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://agpt.co",
    "description": "AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "jackfrued/Python-100-Days",
    "stars": 188206,
    "forks": 55573,
    "language": "Jupyter Notebook",
    "updated": "2026-07-29",
    "home": "",
    "description": "Python - 100天从新手到大师",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "CyC2018/CS-Notes",
    "stars": 186739,
    "forks": 50490,
    "language": "JavaScript",
    "updated": "2026-11-27",
    "home": "http://cyc2018.xyz",
    "description": ":books: 技术面试必备基础知识、Leetcode、计算机操作系统、计算机网络、系统设计",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "getify/You-Dont-Know-JS",
    "stars": 184848,
    "forks": 33257,
    "language": "",
    "updated": "2026-10-31",
    "home": "https://www.amazon.com/dp/B085XXCJ7X",
    "description": "A book series (2 published editions) on the JS language.",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "flutter/flutter",
    "stars": 181779,
    "forks": 31541,
    "language": "Dart",
    "updated": "2026-12-23",
    "home": "https://flutter.dev",
    "description": "Flutter makes it easy and fast to build beautiful apps for mobile and beyond",
    "license": "BSD-3-Clause",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "f/prompts.chat",
    "stars": 180646,
    "forks": 22899,
    "language": "MDX",
    "updated": "2026-12-23",
    "home": "https://prompts.chat",
    "description": "f.k.a. Awesome ChatGPT Prompts. Share, discover, and collect prompts from the community. Free and open source — self-host for your organization with complete privacy.",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "msitarzewski/agency-agents",
    "stars": 177457,
    "forks": 29034,
    "language": "Shell",
    "updated": "2026-12-22",
    "home": "",
    "description": "A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "github/gitignore",
    "stars": 176662,
    "forks": 81857,
    "language": "",
    "updated": "2026-12-11",
    "home": "",
    "description": "A collection of useful .gitignore templates",
    "license": "CC0-1.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "twbs/bootstrap",
    "stars": 175541,
    "forks": 78590,
    "language": "JavaScript",
    "updated": "2026-12-23",
    "home": "https://getbootstrap.com",
    "description": "The most popular HTML, CSS, and JavaScript framework for developing responsive, mobile first projects on the web.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "huggingface/transformers",
    "stars": 170184,
    "forks": 35586,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://huggingface.co/transformers",
    "description": "🤗 Transformers: the model-definition framework for state-of-the-art machine learning models in text, vision, audio, and multimodal models, for both inference and training. ",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "nextlevelbuilder/ui-ux-pro-max-skill",
    "stars": 167958,
    "forks": 17559,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://www.uupm.cc/",
    "description": "An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "clash-verge-rev/clash-verge-rev",
    "stars": 166946,
    "forks": 11919,
    "language": "Rust",
    "updated": "2026-12-23",
    "home": "https://www.clashverge.dev",
    "description": "A modern GUI client based on Tauri, designed to run in Windows, macOS and Linux for tailored proxy experience",
    "license": "GPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "AUTOMATIC1111/stable-diffusion-webui",
    "stars": 165486,
    "forks": 30379,
    "language": "Python",
    "updated": "2026-03-02",
    "home": "",
    "description": "Stable Diffusion web UI",
    "license": "AGPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Graphify-Labs/graphify",
    "stars": 164222,
    "forks": 15869,
    "language": "Python",
    "updated": "2026-12-20",
    "home": "graphify.com",
    "description": "Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "langgenius/dify",
    "stars": 163586,
    "forks": 25947,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://dify.ai",
    "description": "Build Agentic workflows, RAG pipelines, with rich AI model and tool support on one collaborative workspace. Deploy on cloud, VPC, or self-hosted, so teams move from prototype to production without rebuilding the stack.",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "farion1231/cc-switch",
    "stars": 163453,
    "forks": 10594,
    "language": "Rust",
    "updated": "2026-12-23",
    "home": "https://ccswitch.io",
    "description": "A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "jlevy/the-art-of-command-line",
    "stars": 162963,
    "forks": 14838,
    "language": "",
    "updated": "2024-06-25",
    "home": "",
    "description": "Master the command line, in one page",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "open-webui/open-webui",
    "stars": 161828,
    "forks": 23461,
    "language": "Svelte",
    "updated": "2026-12-23",
    "home": "https://openwebui.com",
    "description": "User-friendly AI Interface (Supports Ollama, OpenAI API, ...)",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "anthropics/claude-code",
    "stars": 160198,
    "forks": 24853,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://code.claude.com/docs/en/overview",
    "description": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Snailclimb/JavaGuide",
    "stars": 159962,
    "forks": 46050,
    "language": "JavaScript",
    "updated": "2026-12-23",
    "home": "https://javaguide.cn",
    "description": "从 Java 面试到后端 + AI 全栈开发，覆盖 Java、Go、Python、计算机基础、数据库、分布式、高并发、系统设计、AI 应用开发和 AI 编程。",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Genymobile/scrcpy",
    "stars": 158924,
    "forks": 14519,
    "language": "C",
    "updated": "2026-12-23",
    "home": "",
    "description": "Display and control your Android device",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "langflow-ai/langflow",
    "stars": 157453,
    "forks": 10542,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "http://www.langflow.org",
    "description": "Langflow is a powerful tool for building and deploying AI-powered agents and workflows.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "github/spec-kit",
    "stars": 156647,
    "forks": 14044,
    "language": "Python",
    "updated": "2026-12-22",
    "home": "https://github.github.com/spec-kit/",
    "description": "💫 Toolkit to help you get started with SDD or any other process!",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Comfy-Org/ComfyUI",
    "stars": 152647,
    "forks": 18442,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://www.comfy.org/",
    "description": "The most powerful and modular diffusion model GUI, api and backend with a graph/nodes interface. The fastest local inference engine in the world.",
    "license": "GPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "langchain-ai/langchain",
    "stars": 151128,
    "forks": 25386,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://docs.langchain.com/langchain/",
    "description": "The agent engineering platform.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "harry0703/MoneyPrinterTurbo",
    "stars": 150458,
    "forks": 24326,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "",
    "description": "利用 AI 大模型和自动化工作流，根据主题或关键词一键生成高清短视频。Generate HD short videos from a topic or keyword with an automated AI workflow.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Shubhamsaboo/awesome-llm-apps",
    "stars": 149074,
    "forks": 22000,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://x.com/Saboo_Shubham_",
    "description": "100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source.",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "airbnb/javascript",
    "stars": 148030,
    "forks": 26441,
    "language": "JavaScript",
    "updated": "2026-04-16",
    "home": "",
    "description": "JavaScript Style Guide",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "iptv-org/iptv",
    "stars": 147435,
    "forks": 8804,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://iptv-org.github.io",
    "description": "Collection of publicly available IPTV channels from all over the world",
    "license": "Unlicense",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "ripienaar/free-for-dev",
    "stars": 146358,
    "forks": 15942,
    "language": "HTML",
    "updated": "2026-12-22",
    "home": "https://free-for.dev/",
    "description": "A list of SaaS, PaaS and IaaS offerings that have free tiers of interest to devops and infradev",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "garrytan/gstack",
    "stars": 145494,
    "forks": 21508,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "",
    "description": "Ship agent-written code you can trust: review, QA, a destructive-command guard and PRs that carry their own evidence, for Claude Code and other coding agents.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "x1xhlol/system-prompts-and-models-of-ai-tools",
    "stars": 145268,
    "forks": 34536,
    "language": "",
    "updated": "2026-10-12",
    "home": "",
    "description": "FULL Augment Code, Claude Code, Cluely, CodeBuddy, Comet, Cursor, Devin AI, Junie, Kiro, Leap.new, Lovable, Manus, NotionAI, Orchids.app, Perplexity, Poke, Qoder, Replit, Same.dev, Trae, Traycer AI, VSCode Agent, Warp.dev, Windsurf, Xcode, Z.ai Code, Dia & v0. (And other Open Sourced) System Prompts, Internal Tools & AI Models",
    "license": "GPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "VoltAgent/awesome-design-md",
    "stars": 144700,
    "forks": 15531,
    "language": "",
    "updated": "2026-12-21",
    "home": "https://getdesign.md/design-md-pro",
    "description": "A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "vercel/next.js",
    "stars": 144152,
    "forks": 32204,
    "language": "JavaScript",
    "updated": "2026-12-23",
    "home": "https://nextjs.org",
    "description": "The React Framework",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "yangshun/tech-interview-handbook",
    "stars": 144106,
    "forks": 16918,
    "language": "TypeScript",
    "updated": "2026-12-21",
    "home": "https://www.techinterviewhandbook.org",
    "description": "Curated coding interview preparation materials for busy software engineers",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "microsoft/PowerToys",
    "stars": 142808,
    "forks": 8800,
    "language": "C",
    "updated": "2026-12-23",
    "home": "",
    "description": "Microsoft PowerToys is a collection of utilities that supercharge productivity and customization on Windows",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "ytdl-org/youtube-dl",
    "stars": 141838,
    "forks": 10683,
    "language": "Python",
    "updated": "2026-11-28",
    "home": "http://ytdl-org.github.io/youtube-dl/",
    "description": "Command-line program to download videos from YouTube.com and other video sites",
    "license": "Unlicense",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "ggml-org/llama.cpp",
    "stars": 140340,
    "forks": 27684,
    "language": "C++",
    "updated": "2026-12-23",
    "home": "https://llama.app",
    "description": "LLM inference in C/C++",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "openai/codex",
    "stars": 139766,
    "forks": 22147,
    "language": "Rust",
    "updated": "2026-12-23",
    "home": "",
    "description": "Coding agent that runs in your terminal",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "golang/go",
    "stars": 138451,
    "forks": 19645,
    "language": "Go",
    "updated": "2026-12-22",
    "home": "https://go.dev",
    "description": "The Go programming language",
    "license": "BSD-3-Clause",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "excalidraw/excalidraw",
    "stars": 137921,
    "forks": 16729,
    "language": "TypeScript",
    "updated": "2026-12-22",
    "home": "https://excalidraw.com",
    "description": "Virtual whiteboard for sketching hand-drawn like diagrams",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "rustdesk/rustdesk",
    "stars": 137138,
    "forks": 22677,
    "language": "Rust",
    "updated": "2026-12-23",
    "home": "https://rustdesk.com",
    "description": "An open-source remote desktop application designed for self-hosting, as an alternative to TeamViewer.",
    "license": "AGPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "labuladong/fucking-algorithm",
    "stars": 136163,
    "forks": 23449,
    "language": "Markdown",
    "updated": "2026-10-18",
    "home": "https://labuladong.online/",
    "description": "Crack LeetCode, not only how, but also why. ",
    "license": "",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "debpalash/VoiceStudio",
    "stars": 134476,
    "forks": 15085,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://voicestudio.sh",
    "description": "VoiceStudio is the open-source, fully-local ElevenLabs alternative — voice cloning, voice design, video dubbing, dictation, transcription & audiobook creation in 646 languages.",
    "license": "AGPL-3.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "krahets/hello-algo",
    "stars": 133546,
    "forks": 15600,
    "language": "Python",
    "updated": "2026-12-23",
    "home": "https://www.hello-algo.com",
    "description": "《Hello 算法》：动画图解、一键运行的数据结构与算法教程。支持简中、繁中、English、日本語，提供 Python, Java, C++, C, C#, JS, Go, Swift, Rust, Ruby, Kotlin, TS, Dart 等代码实现",
    "license": "NOASSERTION",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Leonxlnx/taste-skill",
    "stars": 132689,
    "forks": 9029,
    "language": "JavaScript",
    "updated": "2026-12-23",
    "home": "https://tasteskill.dev",
    "description": "Agent skills that give coding agents taste: art direction, reference images and a browser check instead of generic AI pages",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "shadcn-ui/ui",
    "stars": 131394,
    "forks": 11156,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "https://ui.shadcn.com",
    "description": "Composable, accessible components with thoughtful defaults. Build your own component library with code you can customize, extend, and make your own.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "pbakaus/impeccable",
    "stars": 129977,
    "forks": 7958,
    "language": "Rust",
    "updated": "2026-12-23",
    "home": "https://impeccable.style",
    "description": "The design vocabulary for your coding agent. Steer with polish and bolder, review with critique and audit, catch AI slop before it ships.",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Chalarangelo/30-seconds-of-code",
    "stars": 129838,
    "forks": 12509,
    "language": "JavaScript",
    "updated": "2026-12-17",
    "home": "https://30secondsofcode.org/",
    "description": "Coding articles to level up your development skills",
    "license": "CC-BY-4.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "Hack-with-Github/Awesome-Hacking",
    "stars": 128931,
    "forks": 11217,
    "language": "",
    "updated": "2026-10-27",
    "home": "",
    "description": "A collection of various awesome lists for hackers, pentesters and security researchers",
    "license": "CC0-1.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "earendil-works/pi",
    "stars": 128792,
    "forks": 16737,
    "language": "TypeScript",
    "updated": "2026-12-23",
    "home": "",
    "description": "AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "JuliusBrussee/caveman",
    "stars": 128357,
    "forks": 7528,
    "language": "Go",
    "updated": "2026-12-23",
    "home": "https://docs.caveman.so/caveman",
    "description": "why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "kubernetes/kubernetes",
    "stars": 127891,
    "forks": 44639,
    "language": "Go",
    "updated": "2026-12-23",
    "home": "https://kubernetes.io",
    "description": "Production-Grade Container Scheduling and Management",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "react/react-native",
    "stars": 127223,
    "forks": 25522,
    "language": "C++",
    "updated": "2026-12-23",
    "home": "https://reactnative.dev",
    "description": "A framework for building native applications using React",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "TauricResearch/TradingAgents",
    "stars": 127138,
    "forks": 24232,
    "language": "TypeScript",
    "updated": "2026-12-22",
    "home": "https://tauric.ai",
    "description": "TradingAgents: Towards Agentic Finance Research",
    "license": "Apache-2.0",
    "tags": [],
    "asOf": "2026-12-23"
  },
  {
    "id": "addyosmani/agent-skills",
    "stars": 126387,
    "forks": 13147,
    "language": "JavaScript",
    "updated": "2026-12-22",
    "home": "https://skills.addy.ie",
    "description": "Production-grade engineering skills for AI coding agents.",
    "license": "MIT",
    "tags": [],
    "asOf": "2026-12-23"
  }
];
