# AI Novel Creator (小说智造)

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/React-19.0-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6)

一个本地优先的AI小说创作工具，所有数据都保存在你的浏览器中，保护你的创意和隐私。

## ✨ 特性

### 🛡️ 本地优先设计
- 所有数据存储在浏览器IndexedDB中
- 不需要云端账号，开箱即用
- 支持数据备份和恢复
- 完全离线编辑（AI功能需要网络）

### 🤖 AI智能写作
- 三级记忆系统（解决长篇遗忘问题）
- 支持Gemini模型 (Google GenAI SDK)
- 风格模仿和高光片段学习
- 智能续写、改写、扩写

### 📝 专业写作功能
- 章节大纲管理
- 角色关系图谱
- 世界观设定构建
- 字数统计和进度追踪
- 沉浸式写作体验

### 🎨 现代化界面
- 响应式设计，支持移动端
- 深色/浅色主题
- 流畅的动画效果
- 直观的用户界面

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```
打开浏览器访问 http://localhost:3000

### 生产构建
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 📁 项目结构
```text
ai-novel-creator/
├── src/
│   ├── components/     # React组件
│   ├── services/       # 核心服务 (DB, AI)
│   ├── assets/         # 静态资源 (CSS)
│   ├── types/          # TypeScript类型定义
│   ├── utils/          # 工具函数
│   ├── App.tsx         # 主应用组件
│   └── index.tsx       # 应用入口
├── public/           # 公共资源
├── index.html        # HTML入口
└── 配置文件
```

## 🧠 核心技术

### 前端技术栈
- **React** - UI库
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Lucide React** - 图标组件库

### 数据存储
- **IndexedDB** - 本地数据库 (封装于 `services/db.ts`)
- **结构化数据** - 项目、章节、角色、世界观

### AI集成
- **Google GenAI SDK** - Gemini API 直接集成
- **上下文管理** - 自动构建包含世界观和角色的Prompt

## 🔧 配置说明

### AI API配置
项目使用 Google Gemini API。
1. 获取 API Key: [Google AI Studio](https://aistudio.google.com/)
2. 在开发环境中，API Key 通过 `process.env.API_KEY` 注入。

## 📄 许可证
本项目基于 MIT 许可证。

## 🙏 致谢
- React Team
- Google Gemini Team
- Tailwind CSS
