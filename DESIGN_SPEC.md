# UI/UX 设计规范 - H5 个人记账簿

## 📌 设计原则

1. **极简主义**: 界面简洁，去除不必要的装饰元素
2. **高效操作**: 记一笔账 ≤ 3 次点击
3. **视觉反馈**: 所有操作都有即时的视觉/触觉反馈
4. **移动优先**: 为单手操作优化，关键按钮在拇指热区

---

## 🎨 色彩系统

### 主色调 (Primary)
```css
--color-primary: #1989fa;        /* 蓝色 - 主按钮、链接 */
--color-primary-light: #e8f4ff;  /* 浅蓝 - 背景高亮 */
--color-primary-dark: #1570d0;   /* 深蓝 - 按钮按下态 */
```

### 功能色 (Functional)
```css
/* 成功/收入 */
--color-success: #07c160;        /* 绿色 */
--color-success-light: #e8f8f0;

/* 错误/支出 */
--color-danger: #ee0a24;         /* 红色 */
--color-danger-light: #fef0f0;

/* 警告 */
--color-warning: #ff976a;        /* 橙色 */
--color-warning-light: #fff7e8;

/* 信息 */
--color-info: #909399;           /* 灰色 */
```

### 中性色 (Neutral)
```css
--color-text-primary: #323233;   /* 主文本 */
--color-text-secondary: #969799; /* 次要文本 */
--color-text-tertiary: #c8c9cc;  /* 提示文本 */

--color-border: #ebedf0;         /* 边框 */
--color-background: #f7f8fa;     /* 背景色 */
--color-white: #ffffff;
```

### 语义化应用
| 场景 | 颜色 | 示例 |
|------|------|------|
| 收入金额 | `--color-success` | +¥5000.00 |
| 支出金额 | `--color-danger` | -¥58.50 |
| 主按钮 | `--color-primary` | [完成] 按钮 |
| 卡片背景 | `--color-white` | 账目列表项 |
| 页面背景 | `--color-background` | 整体背景 |

---

## ✍️ 字体规范

### 字体族
```css
font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue',
             'PingFang SC', 'Microsoft YaHei', sans-serif;
```
**原因**：优先使用系统字体，保证最佳渲染效果和性能

### 字体大小
```css
--font-size-xs: 10px;     /* 辅助信息 */
--font-size-sm: 12px;     /* 次要文本、时间 */
--font-size-md: 14px;     /* 正文（默认） */
--font-size-lg: 16px;     /* 标题、按钮 */
--font-size-xl: 18px;     /* 页面标题 */
--font-size-xxl: 24px;    /* 金额数字 */
--font-size-huge: 36px;   /* 记账面板金额 */
```

### 字重
```css
--font-weight-normal: 400;   /* 正常 */
--font-weight-medium: 500;   /* 中等强调 */
--font-weight-bold: 600;     /* 强调标题 */
```

### 行高
```css
--line-height-base: 1.5;     /* 正文 */
--line-height-title: 1.2;    /* 标题 */
```

---

## 📐 布局规范

### 间距系统 (8px 倍数)
```css
--spacing-xs: 4px;    /* 极小间距 */
--spacing-sm: 8px;    /* 小间距 */
--spacing-md: 16px;   /* 默认间距 */
--spacing-lg: 24px;   /* 大间距 */
--spacing-xl: 32px;   /* 超大间距 */
```

**使用原则**：
- 卡片内元素间距：`8px`
- 卡片之间间距：`16px`
- 区块之间间距：`24px`

### 圆角
```css
--radius-sm: 4px;      /* 标签、Badge */
--radius-md: 8px;      /* 按钮、输入框 */
--radius-lg: 12px;     /* 卡片 */
--radius-xl: 16px;     /* 大卡片 */
--radius-round: 999px; /* 完全圆角 */
```

### 阴影
```css
--shadow-sm: 0 2px 8px rgba(50, 50, 51, 0.08);   /* 卡片 */
--shadow-md: 0 4px 12px rgba(50, 50, 51, 0.12);  /* 弹出层 */
--shadow-lg: 0 8px 24px rgba(50, 50, 51, 0.16);  /* Modal */
```

### 安全区域
```css
/* 适配 iPhone X 等带刘海屏幕 */
padding-top: env(safe-area-inset-top);
padding-bottom: env(safe-area-inset-bottom);
```

---

## 🧩 组件库 - Vant 4.x

### 选用理由
- ✅ 专为移动端设计，组件丰富
- ✅ 支持 Vue 3 Composition API
- ✅ TypeScript 友好
- ✅ 按需引入，体积小

### 核心组件使用
| 组件 | 用途 | 页面 |
|------|------|------|
| `van-tabbar` | 底部导航栏 | 全局 |
| `van-nav-bar` | 顶部导航栏 | 所有内页 |
| `van-action-sheet` | 底部动作面板 | 记账面板 |
| `van-number-keyboard` | 数字键盘 | 记账面板 |
| `van-grid` | 网格布局 | 分类选择 |
| `van-cell` | 单元格 | 账目列表 |
| `van-button` | 按钮 | 全局 |
| `van-field` | 输入框 | 登录/注册 |
| `van-toast` | 轻提示 | 全局反馈 |
| `van-dialog` | 对话框 | 删除确认 |
| `van-pull-refresh` | 下拉刷新 | 账目列表 |
| `van-list` | 列表懒加载 | 账目列表 |
| `van-skeleton` | 骨架屏 | 列表加载 |

---

## 🎯 图标系统

### 分类图标 (Emoji)
使用 Emoji 作为分类图标，优势：
- ✅ 无需额外加载图标库
- ✅ 跨平台统一显示
- ✅ 色彩丰富，识别度高

**图标尺寸**：32px（记账面板）/ 24px（列表）

### 系统图标 (Vant Icon)
```vue
<van-icon name="add-o" />         <!-- 添加 -->
<van-icon name="edit" />          <!-- 编辑 -->
<van-icon name="delete-o" />      <!-- 删除 -->
<van-icon name="arrow-left" />    <!-- 返回 -->
<van-icon name="search" />        <!-- 搜索 -->
<van-icon name="filter-o" />      <!-- 筛选 -->
```

---

## 📱 主要页面设计

### 1. 底部导航栏 (全局)

```
┌──────────────────────────────┐
│                               │
│    [页面内容区域]             │
│                               │
├──────────────────────────────┤
│  📊      ➕      👤           │
│ 账本    记账    我的          │
└──────────────────────────────┘
```

**设计要点**：
- 高度：50px + `safe-area-inset-bottom`
- 选中状态：主色调 `#1989fa`
- 未选中：次要文本色 `#969799`
- 图标大小：24px
- 文字大小：12px

---

### 2. 登录页

```
┌──────────────────────────────┐
│                               │
│          💰                   │
│       个人记账簿              │
│      Personal Ledger         │
│                               │
│  ┌──────────────────────┐    │
│  │ 📱 手机号/邮箱        │    │
│  └──────────────────────┘    │
│                               │
│  ┌──────────────────────┐    │
│  │ 🔒 密码              │    │
│  └──────────────────────┘    │
│                               │
│  ☑️ 记住我                    │
│                               │
│  ┌──────────────────────┐    │
│  │      登录             │    │
│  └──────────────────────┘    │
│                               │
│    还没有账号？立即注册       │
│                               │
└──────────────────────────────┘
```

**设计要点**：
- Logo：大号 Emoji 💰 (64px)
- 标题：18px，粗体
- 副标题：14px，灰色
- 输入框：高 48px，圆角 8px，左侧图标
- 登录按钮：高 48px，圆角 8px，主色调蓝色
- 注册链接：14px，主色调
- 页面内边距：24px

---

### 3. 账目列表页（首页）

```
┌──────────────────────────────┐
│  账本  [🔍] [⚙️]              │
├──────────────────────────────┤
│  ┌────────────────────────┐  │
│  │ 本月收支                │  │
│  │ 收入 ¥8000.00 支出 ¥3250 │ │
│  │ 结余 ¥4749.50           │  │
│  └────────────────────────┘  │
├──────────────────────────────┤
│  📅 今天                      │
│  ┌──────────────────────────┐│
│  │ 🍔 餐饮        12:30     ││
│  │ 午餐           -¥58.50   ││
│  └──────────────────────────┘│
│  ┌──────────────────────────┐│
│  │ 🚗 交通        08:20     ││
│  │ 地铁           -¥12.00   ││
│  └──────────────────────────┘│
│                               │
│  📅 昨天                      │
│  ┌──────────────────────────┐│
│  │ 💰 工资        09:00     ││
│  │ 12月工资      +¥5000.00  ││
│  └──────────────────────────┘│
│                               │
└──────────────────────────────┘
```

**设计要点**：
- **顶部汇总卡片**：
  - 白色背景，阴影 `--shadow-sm`
  - 圆角 12px
  - 内边距 16px
  - 收入绿色，支出红色，结余根据正负显示

- **日期分组**：
  - 灰色背景条 `#f7f8fa`
  - 高度 32px
  - 左侧内边距 16px
  - 字体 12px，灰色

- **账目卡片**：
  - 白色背景
  - 圆角 12px
  - 内边距 12px
  - 卡片间距 8px
  - 左边框 4px（收入绿色/支出红色）
  - 分类图标：24px
  - 分类名称：14px，粗体
  - 备注：12px，灰色
  - 金额：16px，粗体（收入绿色，支出红色）
  - 时间：12px，灰色

---

### 4. 记账面板 (Bottom Sheet)

```
┌──────────────────────────────┐
│  [支出] [收入]               │
├──────────────────────────────┤
│         ¥ 0.00               │
├──────────────────────────────┤
│  🍔  🚗  🛍️  🎮  🏥         │
│  餐饮 交通 购物 娱乐 医疗     │
│                               │
│  🏠  📚  📦                  │
│  住房 教育 其他               │
├──────────────────────────────┤
│  备注: ___________________   │
│  日期: 2025-12-18 [📅]       │
├──────────────────────────────┤
│  7    8    9    [今天]       │
│  4    5    6    [昨天]       │
│  1    2    3    [前天]       │
│  .    0    ←    [完成]       │
└──────────────────────────────┘
```

**设计要点**：
- **面板高度**：70vh，从底部滑入
- **圆角**：顶部 16px 圆角
- **拖拽指示器**：顶部中央，宽 32px，高 4px，灰色

- **Tab 切换**：
  - 高度 44px
  - 选中状态：主色调，底部 2px 下划线
  - 未选中：灰色

- **金额显示**：
  - 字体 36px，粗体
  - 最小高度 60px
  - 居中对齐
  - 收入绿色，支出红色

- **分类网格**：
  - Grid 布局，4 列
  - 每个单元格 64px × 64px
  - 图标 32px
  - 名称 12px
  - 选中状态：背景色 `--color-primary-light`，蓝色边框

- **备注和日期**：
  - 高度 48px
  - 左侧图标 16px
  - 灰色底色 `#f7f8fa`

- **数字键盘**：
  - 使用 Vant NumberKeyboard 组件
  - 主题色：主色调蓝色
  - 完成按钮：主色调，高亮显示

---

### 5. 编辑账目页

```
┌──────────────────────────────┐
│  [< 返回]  编辑账目  [删除]   │
├──────────────────────────────┤
│  类型                         │
│  ○ 支出  ○ 收入              │
├──────────────────────────────┤
│  金额                         │
│  ¥ 58.50                     │
├──────────────────────────────┤
│  分类                         │
│  🍔 餐饮          [>]        │
├──────────────────────────────┤
│  备注                         │
│  午餐                         │
├──────────────────────────────┤
│  日期                         │
│  2025-12-18       [>]        │
├──────────────────────────────┤
│  ┌──────────────────────┐    │
│  │      保存修改         │    │
│  └──────────────────────┘    │
└──────────────────────────────┘
```

**设计要点**：
- 使用 `van-cell-group` 表单布局
- 每个 Cell 高度 56px
- 删除按钮：红色文字，无背景，置于右上角
- 类型切换：Radio 样式
- 金额输入：点击弹出数字键盘
- 保存按钮：固定在底部，高 48px，主色调

---

## 🎭 交互规范

### 触觉反馈
```javascript
// 关键操作提供触觉反馈（iOS）
// 记账完成、删除成功等
Haptics.notification({ type: 'success' })

// 轻触反馈（按钮点击）
Haptics.impact({ style: 'light' })
```

### 加载状态
- **列表加载**：首次使用 Skeleton 骨架屏，加载更多使用 Spinner
- **按钮加载**：按钮显示 Loading 图标，文字变为"提交中..."
- **页面切换**：路由切换时页面渐入渐出（300ms）

### 空状态
```
┌──────────────────────────────┐
│                               │
│          📭                   │
│      还没有账目记录           │
│    点击下方"记账"开始吧       │
│                               │
└──────────────────────────────┘
```

**空状态元素**：
- 图标：64px，灰色
- 主文案：16px，灰色
- 副文案：14px，浅灰色

### 错误提示
- **Toast**：轻量错误（网络失败、参数错误），3秒自动消失
- **Dialog**：严重错误（账号被禁用），需手动关闭
- **Notify**：全局提示（Token 即将过期），显示在顶部

---

## 📱 响应式设计

### 断点
```css
/* 小屏手机 (320px ~ 375px) */
@media (max-width: 375px) {
  --font-size-huge: 32px; /* 缩小记账面板金额 */
  --spacing-md: 12px;     /* 缩小间距 */
}

/* 中屏手机 (375px ~ 414px) - 主要适配 */
/* 默认样式 */

/* 大屏手机 / 平板 (> 768px) */
@media (min-width: 768px) {
  .app-container {
    max-width: 480px; /* 居中显示 */
    margin: 0 auto;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
  }
}
```

### 安全区域适配
```css
/* Tabbar 底部安全区域 */
.van-tabbar {
  padding-bottom: env(safe-area-inset-bottom);
}

/* 页面顶部刘海适配 */
.van-nav-bar {
  padding-top: env(safe-area-inset-top);
}

/* 底部面板适配 */
.action-sheet {
  padding-bottom: calc(16px + env(safe-area-inset-bottom));
}
```

---

## 🎬 动画规范

### 过渡时长
```css
--transition-fast: 150ms;    /* 按钮点击、颜色变化 */
--transition-base: 300ms;    /* 页面切换、面板展开 */
--transition-slow: 500ms;    /* 大面积动画 */
```

### 缓动函数
```css
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);     /* 默认 */
--ease-out: cubic-bezier(0.0, 0, 0.2, 1);        /* 出现 */
--ease-in: cubic-bezier(0.4, 0, 1, 1);           /* 消失 */
```

### 页面切换动画
```vue
<transition name="slide-right">
  <router-view />
</transition>

<style>
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 300ms var(--ease-in-out);
}
.slide-right-enter-from {
  transform: translateX(100%);
  opacity: 0;
}
.slide-right-leave-to {
  transform: translateX(-30%);
  opacity: 0.5;
}
</style>
```

### 记账面板动画
```css
/* 从底部滑入 */
.action-sheet-enter-active,
.action-sheet-leave-active {
  transition: transform 300ms var(--ease-out);
}
.action-sheet-enter-from {
  transform: translateY(100%);
}
.action-sheet-leave-to {
  transform: translateY(100%);
}
```

---

## 🎨 主题定制（Vant）

### 自定义主题变量
```css
/* 覆盖 Vant 默认主题 */
:root {
  --van-primary-color: #1989fa;
  --van-success-color: #07c160;
  --van-danger-color: #ee0a24;
  --van-warning-color: #ff976a;
  --van-text-color: #323233;
  --van-text-color-2: #969799;
  --van-text-color-3: #c8c9cc;
  --van-border-color: #ebedf0;
  --van-background-color: #f7f8fa;
  --van-radius-md: 8px;
  --van-radius-lg: 12px;
}
```

---

## ✅ 设计交付清单

### 必须提供
- [x] 色彩系统定义（主色、功能色、中性色）
- [x] 字体规范（字体族、大小、字重、行高）
- [x] 间距/圆角/阴影系统（基于 8px）
- [x] 组件库选型（Vant 4.x）
- [x] 主要页面布局（5 个核心页面）
- [x] 交互规范（触觉反馈、加载状态、空状态、错误提示）
- [x] 响应式设计（断点、安全区域）
- [x] 动画规范（过渡时长、缓动函数、页面切换）

### 可选扩展（Phase 2）
- [ ] 设计稿（Figma/Sketch）
- [ ] 切图资源
- [ ] 动画效果视频演示
- [ ] 暗色模式适配

---

## 📝 开发建议

### 全局样式文件结构
```
src/assets/styles/
├── variables.css         # CSS 变量定义
├── reset.css             # 样式重置
├── common.css            # 公共样式
└── vant-theme.css        # Vant 主题定制
```

### 组件样式规范
```vue
<style scoped>
/* 1. 使用 CSS 变量 */
.button {
  background-color: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
}

/* 2. 避免魔法数字 */
/* ❌ 不好 */
.card {
  margin: 15px;
}

/* ✅ 好 */
.card {
  margin: var(--spacing-md);
}
</style>
```

---

## 📝 更新日志

- **2025-12-18**: 初始版本，定义 H5 端完整设计规范

---

**文档状态**：✅ 已完成
**下一步**：用户确认设计规范，正式进入 Phase 2 开发阶段
