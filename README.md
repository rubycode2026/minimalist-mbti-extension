# MBTI 极简测试 Chrome 插件 (Minimalist MBTI Chrome Extension)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

一款极简美学、直击核心的 MBTI 性格测试 Chrome 浏览器插件。只需 3 分钟，通过 16 道强区分度的情境化问题，快速获取专属于你的人生、工作和学习行动指南。

## ✨ 核心特色

* **极简美学 UI**：采用暗黑模式 (Dark Mode)、毛玻璃卡片 (Glassmorphism) 以及动态呼吸渐变背景。背景色会根据最终测出的 MBTI 类型动态变化主题色。
* **拒绝废话**：去除了市面上动辄近百题的枯燥问卷，精炼为 16 道核心二选一情境题，大大降低认知负担。
* **强指导性结果**：测试结果不再是晦涩冗长的性格描述，而是直接输出实用的**行动指南卡片**：
  * 💼 **工作指南**：推荐职位、避雷环境以及职场箴言。
  * 📚 **学习指南**：专属的学习舒适区与瓶颈突破策略。
  * 🌱 **生活与社交**：最适合的解压回血方式与契合的好友类型。

## 🚀 立即体验 (作为普通用户安装)

如果你只是想使用这款插件，请按照以下步骤安装：

1. 下载本仓库，或者在 [Releases](#) 页面下载最新的 `dist.zip` 文件并解压，你将得到一个 `dist` 文件夹。
2. 打开 Chrome 浏览器，在地址栏输入 `chrome://extensions/` 进入扩展程序页面。
3. 开启右上角的 **开发者模式 (Developer mode)**。
4. 点击左上角的 **加载已解压的扩展程序 (Load unpacked)**。
5. 选择你刚刚解压的 `dist` 文件夹。
6. 安装成功！建议将插件固定在浏览器右上角栏，随时点击开启测试。

## 🛠 开发与构建 (针对开发者)

本项目完全采用原生 **Vanilla JavaScript + Vanilla CSS** 编写，通过 **Vite** 进行极速构建，没有任何沉重的框架负担。

### 1. 环境准备
确保你的电脑上已经安装了 [Node.js](https://nodejs.org/) (建议版本 v16+)。

### 2. 本地运行与调试
克隆项目到本地后，在根目录下执行以下命令：

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev
```
此时你可以在浏览器中打开 `http://localhost:5173/` 实时预览和调试 UI。

### 3. 构建发布版
当修改完代码后，运行以下命令：

```bash
npm run build
```
Vite 会自动将源代码压缩、混淆，并把所有需要的静态资源输出到 `dist/` 目录下。这个 `dist/` 目录就是最终提交给 Chrome 的扩展程序包。

## 📁 目录结构说明

```
.
├── public/
│   └── manifest.json        # Chrome 插件核心配置文件
├── src/
│   ├── data/
│   │   ├── questions.js     # 16道题库数据
│   │   └── personalities.js # 16型人格详尽解析数据
│   ├── main.js              # 核心交互逻辑与页面路由渲染
│   └── style.css            # 全局样式（含毛玻璃与微动画定义）
├── index.html               # 插件入口页面
├── package.json             # 项目依赖与脚本配置
└── vite.config.js           # Vite 配置 (若有定制)
```

## 🤝 贡献指南
欢迎提交 Pull Request 来完善这个项目！
* 如果你发现了错别字或者解析不准确的地方，可以直接修改 `src/data/personalities.js` 并提交 PR。
* 欢迎对 UI 动画进行优化。

## 📄 许可证
本项目采用 [MIT License](LICENSE) 开源许可证。
