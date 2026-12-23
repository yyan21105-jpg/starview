# 第一次把星览发布到 GitHub

这份教程使用 GitHub 网页操作，无需敲命令。第 1 至 3 步会把源代码放到 GitHub，第 4 步可以让别人直接打开网页体验。

## 1. 检查本地项目

打开 `starview` 文件夹，双击 `index.html`。确认看得到小猫插画、中文介绍和项目卡片。若拿到的是 ZIP 文件，请先全部解压。

打开文件夹后应当能直接看到以下内容。

```text
starview/
  index.html
  style.css
  app.js
  core.js
  catalog.js
  previews.js
  README.md
  PUBLISH.md
  assets/
  tests/
```

## 2. 创建自己的仓库

1. 登录 GitHub，打开 [新建仓库](https://github.com/new)。
2. **Owner** 选择你自己的账号。**Repository name** 填 `starview`，重名时可改成 `my-starview`。
3. **Description** 可以填「用中文发现 GitHub 开源项目，快速查看项目亮点、预览和 Star 数」。
4. **Visibility** 中，Public 表示所有人都能看到源码，Private 表示只对获准访问的人可见。希望先自己练习可以选 Private。使用免费个人账号发布 Pages 网站时，选择 Public。
5. 保持 **Add README** 关闭，项目已有中文 README。仓库初始化的 .gitignore 和 License 都可以先留空。公开前可阅读 [GitHub 仓库许可说明](https://docs.github.com/zh/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)，决定是否允许他人修改和分发代码。
6. 点击 **Create repository**。

## 3. 上传并检查代码

1. 在空仓库页面点击 **uploading an existing file**。如果已经有文件，点 **Add file → Upload files**。
2. 在电脑上进入 `starview` 文件夹，将上面列出的 **8 个文件和 2 个文件夹** 一起拖进上传区域。保持 `assets` 和 `tests` 各自的目录结构。不要上传压缩包、外层文件夹或隐藏的 `.git` 目录。
3. 在提交说明中填「首次发布星览，支持中文检索、项目预览和本地收藏」。确认只包含项目文件，然后点击 **Commit changes** 完成提交。
4. 返回 **Code** 页面，确认 `index.html` 就在仓库根目录，向下滚动可以看到 README 和首页截图。此时你的第一个 GitHub 项目就已发布到仓库。

## 4. 可选，让别人点开就能用

**开启前先确认可以公开网页及其中的数据。** 使用 GitHub Pages 发布后，访问者可以查看网页中包含的代码和资料。

1. 打开仓库的 **Settings → Pages**。
2. 找到 **Build and deployment**，在 **Source** 中选 **Deploy from a branch**。
3. 在 **Branch** 选刚上传文件的分支，通常是 `main`。文件夹选 **/ (root)**，点击 **Save**。
4. 等待部署完成，回到 Pages 页面点 **Visit site**。访问地址通常是 `https://你的用户名.github.io/starview/`，最后一段取决于仓库名称。
5. 用手机打开这个网址，试着搜索「流程图」并收藏一个项目。可以把网址填到仓库右侧 **About** 的 **Website** 一栏。

## 如果页面显示不对

- **网页出现 404**　确认部署已完成、分支正确，且根目录有小写的 `index.html`。若网页网址中缺少仓库名，直接使用 Pages 给出的链接。
- **缺少图片或按钮没有反应**　检查 `assets` 是否按原目录上传，所有 JS 和 CSS 文件是否与 `index.html` 同级。
- **看不到在线数据**　匿名接口有限额。稍后点项目详情的「刷新数据」。本地精选项目可以继续使用。
- **收藏列表为空**　网页地址与本地文件有不同的存储空间，本机收藏不会自动同步到网站。

## 下次怎么更新

在仓库 **Code** 页面打开 `catalog.js`，点铅笔图标编辑某个项目的中文简介，再提交更改。Pages 会按已配置的发布分支重新部署。网页上传时，本地文件与 GitHub 之间没有自动同步，记得保留自己的修改。

GitHub 官方中文文档提供了 [新建仓库](https://docs.github.com/zh/repositories/creating-and-managing-repositories/quickstart-for-repositories)、[上传文件](https://docs.github.com/zh/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) 和 [配置 Pages 发布源](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 的操作说明。
