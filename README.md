# 星览 · StarView

**用中文看懂 GitHub 项目。** 输入中文关键词或公开仓库链接，先看用途、功能要点和 Star 数，再决定要不要深入了解。

![星览首页，展示 Excalidraw、Dify 和 Uptime Kuma 的功能示意与中文简介](assets/preview.png)

## 直接使用

下载并解压项目，用 Chrome 或 Edge 打开 `index.html`。无需安装依赖，也不用填写 GitHub 令牌。

- **找工具**　搜索「流程图」，打开 Excalidraw，点击「在线体验」即可在白板上画图。
- **看仓库**　输入 `axios/axios` 或 `https://github.com/axios/axios`。详情里会显示 Star、Fork、主要语言、最近推送日期和 README 摘录。
- **读中文**　热门项目卡片直接介绍用途，打开详情查看适用人群和入门示例。其他英文项目默认自动翻译，可在「使用指南」里关闭。此前保存过的偏好继续生效。
- **留着以后看**　点击卡片上的书签，在「我的收藏」中查找。顶部排序可以按 Star 数或最近更新切换。

## 内容从哪里来

| 内容 | 来源和限制 |
| --- | --- |
| 精选项目 | 内置 12 个项目，每个有中文简介、三条亮点和功能示意图。示意图用于解释用途，真实界面以应用为准。 |
| Star 和 Fork | 精选列表使用带日期的 GitHub 数据快照。详情里可以刷新，数字可能随时间变化。Star 是全站用户给该仓库点星的数量。 |
| 在线浏览与搜索 | 「发现更多项目」按 Star 数浏览热门的公开仓库。关键词优先匹配本地内容，也可从本地结果下方继续搜索 GitHub。在线结果每页 25 条，可点击「加载更多」。 |
| 其他仓库 | 尝试识别 README 中常见的中文文件链接，优先提取特性列表或介绍段落，最多三条。识别到 GitHub 托管的演示图片时可点击查看。格式不同可能导致遗漏。 |
| 热门项目 | 内置一份含 100 个项目的榜单快照和中文说明。实时排名可能变化，首次请求失败时可浏览快照。 |
| 翻译 | 开启自动翻译后，浏览器会把接近可见区域的公开英文简介和打开详情时的英文摘录发送给 MyMemory，每段仅取前约 490 字节。内置解读和已有中文内容直接显示。部分项目可能只能根据分类推测用途，原文可展开核对。 |
| 我的收藏 | 通过 `localStorage` 保存在当前浏览器，不会给仓库点 Star。更换浏览器、移动本地文件或清除站点数据，都可能导致收藏无法读取。 |

**网络和隐私**　首次打开首页不需要联网。在线查找会向 GitHub 发送仓库名或搜索关键词。请勿输入密钥或私有内容。GitHub 和翻译服务都可能限流。如果统计接口不可用，星览会尝试直接读取公开 README，并把缺失的统计标为「暂无」。外部官网由各仓库提供。

## 第一次发布

查看 [中文发布教程](PUBLISH.md)，按步骤将代码上传到自己的 GitHub 仓库，并可选开启 GitHub Pages。

## 项目结构

| 文件 | 作用 |
| --- | --- |
| [index.html](index.html) 和 [style.css](style.css) | 页面结构、响应式布局与主题 |
| [catalog.js](catalog.js) | 12 个精选项目的资料和快照 |
| [core.js](core.js) | 解析仓库地址、请求 GitHub、提取 README、翻译摘录 |
| [app.js](app.js) | 搜索、排序、详情、收藏和本地设置 |
| [previews.js](previews.js) | 使用 SVG 绘制功能示意图 |
| [assets](assets/) | 自绘插图、图标和首页截图 |
| [tests/core.test.cjs](tests/core.test.cjs) | 可离线运行的单元测试 |

### 试着做一次修改

打开 `catalog.js`，找出第一个项目的 `summary`，把它改成自己习惯的说法，保存后刷新页面。想继续加项目时，可以复制一整条记录并修改仓库名、数字、来源日期和介绍，在 `previews.js` 中补上对应的预览。

开发时可用 Node.js 22 或更高版本在项目目录运行测试。浏览网页无需安装 Node.js。

```sh
node --test tests/core.test.cjs
```

## 数据、服务与图标

项目使用 [GitHub 仓库搜索接口](https://docs.github.com/en/rest/search/search#search-repositories)、[README 接口](https://docs.github.com/en/rest/repos/contents#get-a-repository-readme)、公开仓库文件和 [MyMemory](https://mymemory.translated.net/)。图标来自 [Lucide](https://lucide.dev/)，许可声明见 [lucide-LICENSE.txt](assets/lucide-LICENSE.txt)。各项目名称和链接用于介绍对应仓库。
