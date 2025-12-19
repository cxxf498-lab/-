# 技术路线图 - H5 个人记账簿

## 🎯 项目概览

**项目名称**: Personal Ledger (个人记账簿)
**架构模式**: 前后端分离 + RESTful API
**开发周期**: 预计 3 个 Phase
**部署方式**: Docker 容器化部署

---

## 🛠️ 技术栈选型

### 前端 (Frontend)
- **框架**: Vue 3.4+ (Composition API)
- **构建工具**: Vite 5.0+
- **UI 库**: Vant 4.x (移动端组件库)
- **状态管理**: Pinia
- **HTTP 客户端**: Axios
- **图表库**: ECharts (用于数据统计)
- **样式方案**: Tailwind CSS + PostCSS
- **类型检查**: TypeScript

### 后端 (Backend)
- **运行时**: Node.js 20.x LTS
- **框架**: Express 4.x
- **ORM**: Prisma (类型安全的现代 ORM)
- **认证**: JWT (jsonwebtoken)
- **密码加密**: bcryptjs
- **参数校验**: Joi
- **日志**: Winston
- **API 文档**: Swagger (swagger-ui-express)

### 数据库 (Database)
- **关系型数据库**: MySQL 8.0
- **缓存 (可选)**: Redis 7.x (用于 Session / 验证码)

### 开发工具
- **版本控制**: Git
- **代码规范**: ESLint + Prettier
- **API 测试**: Postman / Insomnia
- **容器化**: Docker + Docker Compose

---

## 📅 分阶段开发计划

### Phase 1: MVP 核心功能 (基础可用版本)

**目标**: 实现核心记账功能，用户可以注册、登录、记账、查看统计

#### 后端开发
- [x] 项目初始化与目录结构搭建
- [ ] 数据库设计与 Prisma Schema 定义
  - User 表 (用户)
  - Category 表 (分类)
  - Record 表 (账目记录)
  - Admin 表 (管理员)
- [ ] 用户认证模块
  - 注册 API (POST /api/auth/register)
  - 登录 API (POST /api/auth/login)
  - JWT 中间件
- [ ] 记账核心 API
  - 创建账目 (POST /api/records)
  - 获取账目列表 (GET /api/records)
  - 编辑账目 (PUT /api/records/:id)
  - 删除账目 (DELETE /api/records/:id)
- [ ] 分类管理 API
  - 获取系统分类 (GET /api/categories)
  - 自定义分类 CRUD

#### 前端开发
- [ ] 项目初始化 (Vite + Vue 3 + TypeScript)
- [ ] 基础布局组件
  - Tabbar 导航栏
  - 顶部导航
- [ ] 用户认证页面
  - 登录页
  - 注册页
- [ ] 记账核心页面
  - 记账页 (底部弹出选择器 + 数字键盘)
  - 账目列表页 (分页加载)
  - 账目编辑页
- [ ] 路由与状态管理配置

#### 交付标准
- ✅ 用户可以注册、登录
- ✅ 用户可以添加、编辑、删除账目
- ✅ 账目列表正常展示
- ✅ 前后端 API 联调通过

**预计完成度**: **60%**

---

### Phase 2: 数据统计 + 后台管理 (功能完整版本)

**目标**: 增加数据统计功能，实现后台管理系统

#### 后端开发
- [ ] 统计分析 API
  - 月度汇总 (GET /api/statistics/monthly)
  - 分类占比 (GET /api/statistics/category-ratio)
  - 趋势分析 (GET /api/statistics/trend)
- [ ] 后台管理 API
  - 管理员登录 (POST /api/admin/login)
  - 用户管理 (CRUD)
  - 全局数据看板 (GET /api/admin/dashboard)
  - 用户禁用/启用

#### 前端开发
- [ ] 用户端统计页面
  - 月度汇总卡片
  - ECharts 饼图 (分类占比)
  - ECharts 折线图 (趋势)
- [ ] 筛选与搜索功能
  - 按分类筛选
  - 按时间范围筛选
  - 关键词搜索
- [ ] 个人中心页面
  - 个人信息展示/编辑
  - 修改密码
  - 退出登录

#### 后台管理前端 (独立项目)
- [ ] 后台管理项目初始化 (Vue 3 + Element Plus)
- [ ] 管理员登录页
- [ ] 用户管理页面 (Table + 分页)
- [ ] 数据看板 (卡片 + 图表)
- [ ] 系统配置页 (分类管理)

#### 交付标准
- ✅ 用户端统计图表正常展示
- ✅ 筛选搜索功能可用
- ✅ 后台管理系统可以管理用户
- ✅ 数据看板展示正确

**预计完成度**: **85%**

---

### Phase 3: 优化与上线准备 (生产级版本)

**目标**: 性能优化、安全加固、部署上线

#### 后端优化
- [ ] SQL 查询优化 (索引优化)
- [ ] API 响应缓存 (Redis)
- [ ] 日志系统完善 (Winston)
- [ ] 错误处理中间件
- [ ] API 限流 (express-rate-limit)
- [ ] CORS 配置
- [ ] 环境变量管理 (.env)

#### 前端优化
- [ ] 代码分割 (Lazy Loading)
- [ ] 图片懒加载
- [ ] 打包体积优化
- [ ] PWA 支持 (可选)
- [ ] 错误边界与埋点

#### 安全加固
- [ ] SQL 注入防护 (Prisma 天然防护)
- [ ] XSS 防护 (DOMPurify)
- [ ] CSRF 防护
- [ ] 密码强度校验
- [ ] API 接口鉴权完善

#### 部署与运维
- [ ] Dockerfile 编写
  - backend.Dockerfile
  - frontend.Dockerfile
- [ ] Docker Compose 配置
  - MySQL 容器
  - Redis 容器
  - Backend 容器
  - Frontend Nginx 容器
- [ ] 数据库迁移脚本
- [ ] 环境配置文档
- [ ] 部署脚本 (deploy.sh)

#### 交付标准
- ✅ 所有接口响应时间 < 300ms
- ✅ 前端首屏加载 < 2s (4G 网络)
- ✅ 通过 OWASP Top 10 安全检查
- ✅ Docker 一键部署成功
- ✅ 生产环境稳定运行

**预计完成度**: **100%**

---

## 📐 架构设计

### 系统架构图
```
┌─────────────────────────────────────────────┐
│              Nginx (反向代理)                │
└─────────────┬───────────────────────────────┘
              │
      ┌───────┴────────┐
      │                │
┌─────▼──────┐  ┌──────▼──────┐
│  Frontend  │  │   Backend   │
│  (Vue 3)   │  │  (Express)  │
│   :80      │  │   :3000     │
└────────────┘  └──────┬───────┘
                       │
              ┌────────┴────────┐
              │                 │
        ┌─────▼─────┐    ┌──────▼──────┐
        │   MySQL   │    │    Redis    │
        │   :3306   │    │    :6379    │
        └───────────┘    └─────────────┘
```

### 后端分层架构
```
backend/
├── controllers/    # 控制器层 (处理 HTTP 请求)
├── services/       # 业务逻辑层
├── repositories/   # 数据访问层 (Prisma)
├── middlewares/    # 中间件 (认证、日志、错误处理)
├── validators/     # 参数校验
├── utils/          # 工具函数
└── routes/         # 路由定义
```

### 数据库设计 (核心表)

#### User (用户表)
```prisma
model User {
  id          Int       @id @default(autoincrement())
  phone       String?   @unique
  email       String?   @unique
  password    String
  nickname    String?
  avatar      String?
  status      Int       @default(1)  // 1: 正常, 0: 禁用
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  records     Record[]
}
```

#### Category (分类表)
```prisma
model Category {
  id        Int       @id @default(autoincrement())
  name      String
  type      String    // 'income' | 'expense'
  icon      String?
  isSystem  Boolean   @default(false)
  userId    Int?      // null 表示系统分类
  createdAt DateTime  @default(now())
  records   Record[]
}
```

#### Record (账目记录表)
```prisma
model Record {
  id          Int       @id @default(autoincrement())
  userId      Int
  categoryId  Int
  type        String    // 'income' | 'expense'
  amount      Decimal   @db.Decimal(10, 2)
  note        String?
  recordDate  DateTime
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  user        User      @relation(fields: [userId], references: [id])
  category    Category  @relation(fields: [categoryId], references: [id])

  @@index([userId, recordDate])
}
```

---

## 🚀 部署方案

### 开发环境
```bash
# 前端
cd frontend && npm run dev  # http://localhost:5173

# 后端
cd backend && npm run dev   # http://localhost:3000

# 数据库
docker run -d -p 3306:3306 mysql:8.0
```

### 生产环境 (Docker Compose)
```bash
docker-compose up -d
```

**访问地址**:
- 用户端: http://your-domain.com
- 后台管理: http://your-domain.com/admin
- API 文档: http://your-domain.com/api-docs

---

## 📊 里程碑时间线

| 阶段 | 核心交付 | 状态 |
|------|----------|------|
| **Phase 1** | MVP 核心记账功能 | 🔵 待启动 |
| **Phase 2** | 数据统计 + 后台管理 | ⚪ 未开始 |
| **Phase 3** | 优化与部署上线 | ⚪ 未开始 |

---

## 📝 更新日志

- **2025-12-18**: 初始版本，确定技术栈与分阶段计划

---

**当前状态**: ✅ 架构方案已确认
**下一步**: 生成项目目录结构，启动 Phase 1 开发
