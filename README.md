# MealSync - AI驱动的用餐时间管理应用

<div align="center">

🍽️ **MealSync** - 让忙碌的你不再错过用餐时间

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?logo=fastapi)](https://fastapi.tiangolo.com/)

</div>

## 📖 项目简介

MealSync 是一个AI驱动的用餐时间与决策引擎，专为会议密集的专业人士设计。通过智能分析日历，预测"饥饿块"（长时间无间隙会议），并在最佳时机提醒您用餐。

### 核心功能

- 📅 **智能日历同步** - 集成Google Calendar，自动分析日程
- ⚠️ **饥饿块检测** - 识别≥3小时的连续会议时段
- 🤖 **AI食物推荐** - 基于饮食偏好智能推荐
- 📊 **MPR追踪** - 用餐准时率（Meal Punctuality Rate）可视化
- 🔔 **智能提醒** - 在饥饿块开始前20分钟提醒

## 🏗️ 技术栈

### 前端（PWA）
- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **状态管理**: Zustand
- **UI组件**: 自定义组件
- **图表**: Recharts
- **路由**: React Router
- **PWA**: Vite PWA Plugin

### 后端（API）
- **框架**: FastAPI (Python)
- **数据库**: SQLite (开发) / PostgreSQL (生产)
- **ORM**: SQLAlchemy
- **认证**: JWT (待实现OAuth)

## 🚀 快速开始

### 前置要求

- Node.js 18+ (前端)
- Python 3.11+ (后端)
- npm 或 yarn

### 前端安装

```bash
# 进入前端目录
cd mealsync-web

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

### 后端安装

```bash
# 进入后端目录
cd mealsync-api

# 安装Python依赖（推荐使用uv）
uv pip install -r requirements.txt

# 或使用pip
pip install -r requirements.txt

# 复制环境变量示例文件
cp .env.example .env
# 编辑 .env 填写配置

# 启动API服务器
uv run python app/main.py

# 或直接使用
python app/main.py

# API文档访问 http://localhost:8000/docs
```

## 📁 项目结构

```
mealsync/
├── mealsync-web/          # 前端PWA应用
│   ├── src/
│   │   ├── components/    # React组件
│   │   │   ├── Dashboard.tsx
│   │   │   ├── CalendarSync.tsx
│   │   │   └── FamineBlocksDisplay.tsx
│   │   ├── pages/         # 页面
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Settings.tsx
│   │   ├── store/         # 状态管理
│   │   └── services/      # API服务
│   ├── package.json
│   └── vite.config.ts
│
└── mealsync-api/          # 后端API
    ├── app/
    │   ├── routers/       # API路由
    │   │   ├── auth.py
    │   │   ├── calendar.py
    │   │   ├── meals.py
    │   │   └── recommendations.py
    │   ├── models.py      # 数据库模型
    │   ├── schemas.py     # Pydantic模型
    │   └── main.py        # 应用入口
    └── requirements.txt
```

## 🎯 当前开发状态

### ✅ 已完成
- [x] 前端项目架构搭建
- [x] React应用基础框架
- [x] 登录页面（模拟OAuth）
- [x] 主页面与导航
- [x] 设置页面
- [x] Dashboard组件（MPR可视化）
- [x] 日历同步组件
- [x] 饥饿块显示组件
- [x] 后端API基础架构
- [x] 数据库模型设计
- [x] API路由（认证、日历、用餐、推荐）

### 🚧 开发中
- [ ] Google Calendar OAuth集成
- [ ] 饥饿块检测算法实现
- [ ] 实际API与前端连接
- [ ] PWA离线功能

### 📋 待开发
- [ ] 真实外卖平台集成
- [ ] OCR菜单扫描
- [ ] HealthKit数据同步
- [ ] 生产环境部署

## 📊 核心概念

### MPR (Meal Punctuality Rate) - 用餐准时率

```
MPR = (准时用餐次数 / 总用餐次数) × 100%
```

**准时定义**: 在提醒时间的±20分钟内完成用餐

**目标**:
- MVP: MPR ≥ 60%
- 6个月: MPR ≥ 75%
- 12个月: MPR ≥ 85%

### 饥饿块（Famine Block）

连续≥3小时的会议时段，事件间隙≤10分钟，无法用餐。

## 🔧 配置说明

### 环境变量（后端）

复制 `.env.example` 为 `.env` 并配置：

```env
DATABASE_URL=sqlite:///./mealsync.db
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
SECRET_KEY=your_jwt_secret
```

## 📱 PWA功能

- ✅ 离线缓存
- ✅ 安装到主屏幕
- ✅ 推送通知
- ✅ 后台同步

## 🤝 贡献指南

欢迎贡献！请遵循以下步骤：

1. Fork本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 📞 联系方式

项目链接: [https://github.com/yourusername/mealsync](https://github.com/yourusername/mealsync)

---

<div align="center">
Made with ❤️ by MealSync Team
</div>
