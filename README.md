# 任务管理应用 (Task Manager)

一个基于 React 的现代化任务管理工具，支持任务 CRUD、高级过滤、批量操作、分类管理等功能。

## ✨ 功能特性

- 🔐 用户认证（注册/登录/登出）
- 📋 任务增删改查
- 🏷️ 任务分类、优先级、截止日期
- 🔍 实时搜索与多维度过滤
- ⬆️⬇️ 灵活排序（按日期、优先级、标题）
- ✅ 批量操作（批量标记、批量删除）
- 🗂️ 分类管理
- 📱 响应式设计
- ⚡ 本地数据持久化

## 🛠️ 技术栈

- React 18 + Vite
- React Router v6
- Context API + useReducer
- Tailwind CSS v4
- UUID

## 🚀 快速开始

### 安装依赖

\`\`\`bash
npm install
\`\`\`

### 启动开发服务器

\`\`\`bash
npm run dev
\`\`\`
访问 http://localhost:5173

### 构建生产版本

\`\`\`bash
npm run build
\`\`\`

### 预览生产构建

\`\`\`bash
npm run preview
\`\`\`

## 📦 项目结构

\`\`\`
src/
├── components/ # 可复用组件
│ ├── common/ # 通用组件（Loading, Error...）
│ ├── layout/ # 布局组件（Navbar）
│ └── task/ # 任务相关组件
├── contexts/ # Context 状态管理
├── hooks/ # 自定义 Hooks
├── pages/ # 页面组件
├── services/ # API 模拟层
├── utils/ # 工具函数
├── App.jsx
└── main.jsx
\`\`\`

## 🧪 测试账号

- 邮箱：`test@example.com`
- 密码：`123456`

## 📄 许可证

## 🌐 线上演示
访问：[https://task-manager-xxxxx.vercel.app](https://task-manager-xxxxx.vercel.app)
MIT
