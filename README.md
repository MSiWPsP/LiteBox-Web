# 轻匣 LiteBox 展示站

[网站](https://msiwpsp.github.io/LiteBox-Web/) · [开发者](https://github.com/MSiWPsP) · [桌面预览](docs/screenshots/desktop.png) · [手机预览](docs/screenshots/mobile.png)

独立的简体中文响应式网站，展示轻匣的版本进度、40 款工具、继续处理、最近删除、[隐私说明](https://msiwpsp.github.io/LiteBox-Web/privacy.html)、iPhone 和 iPad 文件筛选示例、系统分享和 5 个快捷指令动作、iOS 模拟器界面、无线传输浏览器示例和操作步骤。页面无需后端、外部字体或分析服务。只展示功能，不接收文件，也不提供应用安装包。

## 开发

使用 Node.js 22 或更高版本，无需安装 npm 依赖。

```sh
node build.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

打开 http://127.0.0.1:4173/ 。构建会校验工具、截图、导航锚点和脚本，再将 public 复制到 dist。资源均为相对路径，支持 GitHub Pages 项目子目录。

## 发布

1. 在 Settings → Pages → Build and deployment 中将 Source 设为 GitHub Actions。免费个人账号需要使用公开仓库。
2. 推送到 main，或在 Actions → Build and deploy LiteBox Web → Run workflow 中选择 main。拉取请求只做构建检查。
3. 部署完成后，从 github-pages 环境打开实际地址。工作流使用 GitHub 自动提供的令牌，只发布 dist 目录。

## 更新内容

- 在 public/catalog.js 修改工具、操作步骤、关联截图和精选清单。使用相关分类截图时，在 related 映射中标明页面名称。
- 在 public/index.html 同步版本、工具数量、测试结果、时间线及常见问题。构建会核对首页与工具清单中的数量和版本。部署后工作流会检查公网首页、工具清单和截图，更新版本时同步调整 .github/workflows/pages.yml 中的版本和资源路径。
- 在 public/images 单独存放用示例数据生成的模拟器截图和图标。网站预览单独保存在 docs/screenshots。发布前核对截图中的文件名和内容。
- 应用版本和路线图由此仓库维护，构建无需读取 iOS 仓库。
