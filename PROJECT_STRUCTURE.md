# 项目目录结构 - Personal Ledger

## 📁 整体结构

```
personal-ledger/
├── backend/                 # 后端项目 (Node.js + Express)
├── frontend/                # 前端用户端 (Vue 3 + Vite)
├── admin/                   # 后台管理端 (Vue 3 + Element Plus)
├── docker/                  # Docker 配置文件
├── docs/                    # 项目文档
├── scripts/                 # 部署与工具脚本
├── .gitignore
├── docker-compose.yml       # Docker Compose 配置
└── README.md                # 项目说明
```

---

## 🔧 Backend 目录结构 (详细)

```
backend/
├── src/
│   ├── config/                  # 配置文件
│   │   ├── database.ts          # 数据库配置
│   │   ├── jwt.ts               # JWT 配置
│   │   └── index.ts
│   │
│   ├── controllers/             # 控制器层 (处理 HTTP 请求)
│   │   ├── auth.controller.ts   # 认证控制器 (登录/注册)
│   │   ├── user.controller.ts   # 用户控制器
│   │   ├── record.controller.ts # 账目控制器
│   │   ├── category.controller.ts # 分类控制器
│   │   ├── statistics.controller.ts # 统计控制器
│   │   └── admin.controller.ts  # 管理员控制器
│   │
│   ├── services/                # 业务逻辑层
│   │   ├── auth.service.ts
│   │   ├── user.service.ts
│   │   ├── record.service.ts
│   │   ├── category.service.ts
│   │   ├── statistics.service.ts
│   │   └── admin.service.ts
│   │
│   ├── repositories/            # 数据访问层 (Prisma ORM)
│   │   ├── user.repository.ts
│   │   ├── record.repository.ts
│   │   ├── category.repository.ts
│   │   └── admin.repository.ts
│   │
│   ├── middlewares/             # 中间件
│   │   ├── auth.middleware.ts   # JWT 认证中间件
│   │   ├── error.middleware.ts  # 错误处理中间件
│   │   ├── logger.middleware.ts # 日志中间件
│   │   └── validator.middleware.ts # 参数校验中间件
│   │
│   ├── validators/              # 参数校验规则 (Joi)
│   │   ├── auth.validator.ts
│   │   ├── record.validator.ts
│   │   └── user.validator.ts
│   │
│   ├── routes/                  # 路由定义
│   │   ├── auth.routes.ts       # /api/auth/*
│   │   ├── user.routes.ts       # /api/users/*
│   │   ├── record.routes.ts     # /api/records/*
│   │   ├── category.routes.ts   # /api/categories/*
│   │   ├── statistics.routes.ts # /api/statistics/*
│   │   ├── admin.routes.ts      # /api/admin/*
│   │   └── index.ts             # 路由聚合
│   │
│   ├── utils/                   # 工具函数
│   │   ├── jwt.util.ts          # JWT 生成/验证
│   │   ├── bcrypt.util.ts       # 密码加密
│   │   ├── response.util.ts     # 统一响应格式
│   │   └── logger.util.ts       # 日志工具 (Winston)
│   │
│   ├── types/                   # TypeScript 类型定义
│   │   ├── express.d.ts         # Express 扩展类型
│   │   ├── user.types.ts
│   │   └── record.types.ts
│   │
│   ├── prisma/                  # Prisma ORM
│   │   ├── schema.prisma        # 数据库模型定义
│   │   ├── migrations/          # 数据库迁移文件
│   │   └── seed.ts              # 数据库种子数据
│   │
│   ├── app.ts                   # Express 应用配置
│   └── server.ts                # 服务启动入口
│
├── tests/                       # 测试文件
│   ├── unit/                    # 单元测试
│   └── integration/             # 集成测试
│
├── .env.example                 # 环境变量示例
├── .env                         # 环境变量 (不提交到 Git)
├── .eslintrc.js                 # ESLint 配置
├── .prettierrc                  # Prettier 配置
├── tsconfig.json                # TypeScript 配置
├── package.json
└── README.md
```

---

## 🎨 Frontend 目录结构 (详细)

```
frontend/
├── public/                      # 静态资源
│   ├── favicon.ico
│   └── logo.png
│
├── src/
│   ├── api/                     # API 请求封装
│   │   ├── request.ts           # Axios 实例配置
│   │   ├── auth.api.ts          # 认证相关 API
│   │   ├── record.api.ts        # 账目相关 API
│   │   ├── category.api.ts      # 分类相关 API
│   │   ├── statistics.api.ts    # 统计相关 API
│   │   └── user.api.ts          # 用户相关 API
│   │
│   ├── assets/                  # 资源文件
│   │   ├── images/              # 图片
│   │   ├── icons/               # 图标
│   │   └── styles/              # 全局样式
│   │       ├── variables.css    # CSS 变量
│   │       └── global.css       # 全局样式
│   │
│   ├── components/              # 公共组件
│   │   ├── common/              # 通用组件
│   │   │   ├── AppTabbar.vue    # 底部导航栏
│   │   │   ├── AppNavbar.vue    # 顶部导航栏
│   │   │   └── LoadingSpinner.vue
│   │   ├── record/              # 记账相关组件
│   │   │   ├── RecordItem.vue   # 账目列表项
│   │   │   ├── CategoryPicker.vue # 分类选择器
│   │   │   └── DatePicker.vue   # 日期选择器
│   │   └── statistics/          # 统计相关组件
│   │       ├── PieChart.vue     # 饼图组件
│   │       └── LineChart.vue    # 折线图组件
│   │
│   ├── views/                   # 页面组件
│   │   ├── auth/                # 认证页面
│   │   │   ├── LoginView.vue
│   │   │   └── RegisterView.vue
│   │   ├── record/              # 记账页面
│   │   │   ├── RecordListView.vue   # 账目列表
│   │   │   ├── RecordAddView.vue    # 添加账目
│   │   │   └── RecordEditView.vue   # 编辑账目
│   │   ├── statistics/          # 统计页面
│   │   │   └── StatisticsView.vue
│   │   └── user/                # 用户中心页面
│   │       ├── ProfileView.vue
│   │       └── SettingsView.vue
│   │
│   ├── router/                  # 路由配置
│   │   ├── index.ts             # 路由定义
│   │   └── guards.ts            # 路由守卫 (登录检查)
│   │
│   ├── stores/                  # Pinia 状态管理
│   │   ├── auth.store.ts        # 用户认证状态
│   │   ├── record.store.ts      # 账目数据状态
│   │   ├── category.store.ts    # 分类数据状态
│   │   └── app.store.ts         # 全局应用状态
│   │
│   ├── utils/                   # 工具函数
│   │   ├── format.ts            # 格式化工具 (金额、日期)
│   │   ├── storage.ts           # 本地存储封装
│   │   └── validator.ts         # 表单验证
│   │
│   ├── types/                   # TypeScript 类型
│   │   ├── user.d.ts
│   │   ├── record.d.ts
│   │   └── api.d.ts
│   │
│   ├── App.vue                  # 根组件
│   └── main.ts                  # 入口文件
│
├── index.html
├── vite.config.ts               # Vite 配置
├── tailwind.config.js           # Tailwind CSS 配置
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🖥️ Admin 目录结构 (后台管理)

```
admin/
├── src/
│   ├── api/                     # API 请求
│   │   ├── request.ts
│   │   ├── admin.api.ts
│   │   └── user.api.ts
│   │
│   ├── components/              # 组件
│   │   ├── layout/
│   │   │   ├── Sidebar.vue
│   │   │   └── Header.vue
│   │   └── charts/
│   │       └── Dashboard.vue
│   │
│   ├── views/                   # 页面
│   │   ├── LoginView.vue        # 管理员登录
│   │   ├── DashboardView.vue    # 数据看板
│   │   ├── UserManageView.vue   # 用户管理
│   │   └── CategoryManageView.vue # 分类管理
│   │
│   ├── router/
│   │   └── index.ts
│   │
│   ├── stores/
│   │   └── admin.store.ts
│   │
│   ├── App.vue
│   └── main.ts
│
├── vite.config.ts
├── package.json
└── README.md
```

---

## 🐳 Docker 配置

```
docker/
├── backend.Dockerfile           # 后端 Docker 镜像
├── frontend.Dockerfile          # 前端 Docker 镜像
├── admin.Dockerfile             # 后台 Docker 镜像
└── nginx/
    ├── nginx.conf               # Nginx 配置
    └── default.conf             # 虚拟主机配置
```

---

## 📄 根目录配置文件

### docker-compose.yml
```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    ports:
      - "3306:3306"
    environment:
      MYSQL_ROOT_PASSWORD: root123
      MYSQL_DATABASE: ledger_db
    volumes:
      - mysql_data:/var/lib/mysql

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  backend:
    build:
      context: ./backend
      dockerfile: ../docker/backend.Dockerfile
    ports:
      - "3000:3000"
    depends_on:
      - mysql
      - redis
    environment:
      DATABASE_URL: mysql://root:root123@mysql:3306/ledger_db
      REDIS_URL: redis://redis:6379

  frontend:
    build:
      context: ./frontend
      dockerfile: ../docker/frontend.Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mysql_data:
```

---

## 🚀 快速启动

### 开发环境
```bash
# 1. 启动后端
cd backend
npm install
npx prisma migrate dev
npm run dev

# 2. 启动前端
cd frontend
npm install
npm run dev

# 3. 启动后台管理
cd admin
npm install
npm run dev
```

### 生产环境 (Docker)
```bash
docker-compose up -d
```

---

**文档状态**: ✅ 完成
**下一步**: 等待用户确认目录结构，准备进入 Phase 1 开发
