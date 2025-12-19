# 故障排查指南

## 问题 1: 账目列表一直加载中

### 可能原因
1. 后端 API 未启动或崩溃
2. 前端请求失败
3. Token 过期或无效
4. CORS 跨域问题
5. 数据格式不匹配

### 排查步骤

#### 步骤 1: 检查后端服务
```bash
# 查看后端是否在运行
# 应该看到 "Server is running on http://localhost:3000"
```

访问：http://localhost:3000/health
应该看到：`{"status":"ok","message":"Server is running"}`

如果无法访问，重启后端：
```bash
cd backend
npm run dev
```

#### 步骤 2: 检查浏览器控制台
1. 按 **F12** 打开开发者工具
2. 切换到 **Console** 标签页
3. 查看是否有错误信息（红色文字）

常见错误：
- `Failed to fetch` - 后端未启动
- `CORS error` - 跨域问题
- `401 Unauthorized` - Token 无效，需要重新登录
- `Network Error` - 网络连接问题

#### 步骤 3: 检查网络请求
1. 在开发者工具中切换到 **Network** 标签页
2. 筛选 **Fetch/XHR**
3. 刷新页面或重新进入账目列表
4. 查看 `/api/records` 请求：
   - 状态码应该是 **200**
   - 响应应该包含 `{"success": true, "data": [...]}`

如果状态码是：
- **401**: Token 无效，清除 localStorage 并重新登录
- **404**: API 路由不存在
- **500**: 后端服务器错误，查看后端控制台日志

#### 步骤 4: 清除缓存重新登录
```javascript
// 在浏览器控制台执行
localStorage.clear()
// 然后刷新页面，重新登录
```

---

## 问题 2: 添加记账分类无法选中

### 可能原因
1. 分类数据未加载
2. 分类数据格式错误
3. 种子数据未初始化

### 排查步骤

#### 步骤 1: 检查分类数据是否存在
在浏览器控制台执行：
```javascript
fetch('http://localhost:3000/api/categories', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  }
})
.then(res => res.json())
.then(data => console.log('分类数据:', data))
```

应该看到：
```json
{
  "success": true,
  "data": [
    {"id": 1, "name": "餐饮", "type": "expense", ...},
    ...
  ]
}
```

如果 `data` 为空数组，说明没有分类数据。

#### 步骤 2: 初始化种子数据
```bash
cd backend
npx prisma db seed
```

应该看到：
```
✅ 种子数据插入完成！
   - 支出分类：8 个
   - 收入分类：5 个
```

#### 步骤 3: 检查前端分类加载
在添加账目页面，打开控制台执行：
```javascript
// 查看 Pinia Store 中的分类数据
window.$pinia = document.querySelector('#app').__vueParentComponent.appContext.config.globalProperties.$pinia
const categoryStore = window.$pinia._s.get('category')
console.log('分类数据:', categoryStore.categories)
console.log('支出分类:', categoryStore.expenseCategories)
console.log('收入分类:', categoryStore.incomeCategories)
```

#### 步骤 4: 检查分类选择器
1. 点击"分类"字段
2. 应该弹出分类选择器
3. 应该看到分类列表

如果看不到分类列表：
- 检查 categoryColumns 是否为空
- 检查当前类型（收入/支出）对应的分类是否存在

---

## 问题 3: 无法添加记账记录

### 可能原因
1. 表单验证失败
2. API 请求失败
3. 数据格式错误

### 排查步骤

#### 步骤 1: 检查表单数据
在添加账目页面，打开控制台：
```javascript
// 监听提交事件
document.querySelector('form')?.addEventListener('submit', (e) => {
  console.log('表单数据:', e)
})
```

#### 步骤 2: 查看网络请求
1. 打开 Network 标签页
2. 点击"保存"按钮
3. 查看 `POST /api/records` 请求
4. 检查：
   - 请求体（Request Payload）
   - 响应状态码
   - 响应数据

#### 步骤 3: 手动测试 API
打开 `D:\product\PRD\API_TEST.html` 文件：
1. 测试健康检查
2. 注册/登录
3. 获取分类列表
4. 添加账目

这样可以排除前端问题，确认后端 API 是否正常。

---

## 使用 API 测试页面

我已经为您创建了一个独立的 API 测试页面：

### 打开测试页面
```bash
# 在浏览器中打开
file:///D:/product/PRD/API_TEST.html
# 或者双击文件打开
```

### 测试流程
1. **测试服务器连接** - 确认后端在运行
2. **注册账号** - 创建测试账号
3. **登录** - 获取 Token
4. **获取分类列表** - 检查分类数据
5. **获取账目列表** - 检查账目数据
6. **添加账目** - 测试创建功能

所有测试结果会实时显示，可以看到完整的请求和响应数据。

---

## 常见解决方案

### 方案 1: 完全重置

```bash
# 1. 停止所有服务（Ctrl+C）

# 2. 清除前端缓存
# 在浏览器控制台执行
localStorage.clear()

# 3. 重启后端
cd backend
npm run dev

# 4. 重启前端
cd frontend
npm run dev

# 5. 重新注册账号
访问 http://localhost:5173/register
```

### 方案 2: 重置数据库

```bash
cd backend

# 重置数据库
npx prisma migrate reset

# 重新运行迁移
npx prisma migrate dev

# 插入种子数据
npx prisma db seed
```

### 方案 3: 检查端口占用

```bash
# Windows
netstat -ano | findstr :3000
netstat -ano | findstr :5173

# 如果端口被占用，结束进程或更改端口
```

---

## 调试技巧

### 1. 启用详细日志
在前端 `request.ts` 的响应拦截器中添加：
```typescript
console.log('API Response:', response.data)
```

### 2. 查看 Pinia State
```javascript
// 在浏览器控制台
window.$pinia._s.forEach((store, name) => {
  console.log(name, store.$state)
})
```

### 3. 查看路由状态
```javascript
// 在浏览器控制台
console.log('Current Route:', window.$router.currentRoute.value)
```

---

## 仍然无法解决？

请提供以下信息：

1. **浏览器控制台的完整错误信息**（截图或复制文本）
2. **Network 标签页中失败请求的详细信息**：
   - Request URL
   - Request Method
   - Status Code
   - Request Headers
   - Request Payload
   - Response
3. **后端控制台的输出**（如果有错误）
4. **您执行的操作步骤**

这样我可以更准确地帮您定位问题！
