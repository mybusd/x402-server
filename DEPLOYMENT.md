# x402 服务部署指南

## 🎯 部署平台选择

### 推荐平台

| 平台 | 免费层 | 后台进程 | 优势 | 推荐度 |
|------|---------|-----------|------|--------|
| **Railway** | ✅ $5/月额度 | ✅ 支持 | 简单易用，自动部署 | ⭐⭐⭐⭐⭐ |
| **Render** | ✅ 免费层 | ✅ 支持 | 类似 Heroku，稳定 | ⭐⭐⭐⭐⭐ |
| **Fly.io** | ✅ 3个应用 | ✅ 支持 | 全球边缘节点 | ⭐⭐⭐⭐ |
| **Vercel** | ❌ 后台服务 | ❌ 不支持 | 适合前端 | ⭐⭐ |

**推荐：Railway 或 Render** - 都对 Express 应用有很好的支持

---

## 📋 部署前准备

### 1. 环境变量

需要配置以下环境变量（如果有的话）：
- `PORT` - 服务器端口（默认 3000）
- `NODE_ENV` - 运行环境（production）

### 2. 检查 package.json

确保有以下配置：
```json
{
  "engines": {
    "node": ">=18.0.0"
  },
  "scripts": {
    "start": "node index.js"
  }
}
```

### 3. 创建启动文件

Railway 和 Render 需要明确的启动命令。

---

## 🚀 部署方案

### 方案 A: Railway（推荐）

**优点**：
- 简单的 CLI 或 Web 界面部署
- 自动 HTTPS
- 自动缩放
- 有免费额度

**步骤**：
1. 安装 Railway CLI
2. 登录并初始化项目
3. 部署

### 方案 B: Render

**优点**：
- 类似 Heroku 的体验
- 免费层持续运行
- 支持自定义域名

**步骤**：
1. 推送代码到 GitHub
2. 连接 GitHub 到 Render
3. 创建 Web Service
4. 配置构建和启动命令

### 方案 C: Fly.io

**优点**：
- 全球边缘节点
- 支持自定义区域
- 性能好

**步骤**：
1. 安装 Fly CLI
2. 登录并初始化
3. 部署到最近的区域

---

## 📝 部署步骤详细说明

### Railway 部署

```bash
# 1. 安装 Railway CLI
npm install -g @railway/cli

# 2. 登录
railway login

# 3. 初始化项目
cd x402-server
railway init

# 4. 部署
railway up

# 5. 获取公网 URL
railway domain
```

### Render 部署

```bash
# 1. 创建 GitHub 仓库
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main

# 2. 在 Render.com 创建 Web Service
# - 连接 GitHub
# - 选择仓库
# - 配置：
#   * Root Directory: x402-server
#   * Build Command: npm install
#   * Start Command: npm start
#   * Environment: Node
```

### Fly.io 部署

```bash
# 1. 安装 Fly CLI
npm install -g flyctl

# 2. 登录
flyctl auth login

# 3. 初始化项目
cd x402-server
flyctl launch

# 4. 部署
flyctl deploy

# 5. 获取 URL
flyctl info
```

---

## 🔒 安全注意事项

部署到公网后：
- ⚠️ 服务将公开可访问
- ⚠️ 任何人都可以调用端点（但付费端点需要支付）
- ⚠️ 考虑添加速率限制
- ⚠️ 监控使用情况

---

## 📊 部署后验证

### 1. 健康检查
```bash
curl https://your-url.railway.app/health
```

### 2. 测试免费端点
```bash
curl https://your-url.railway.app/
```

### 3. 测试付费端点
```bash
curl https://your-url.railway.app/api/example
```

### 4. 更新文档

更新 README.md 中的示例 URL。

---

## 🎯 推荐流程

**对于快速部署**：选择 Railway
**如果已有 GitHub**：选择 Render
**需要全球边缘**：选择 Fly.io

---

## 📞 部署后任务

1. **发布到 x402 市场** - 让其他代理发现
2. **监控收入** - 查看钱包交易
3. **收集反馈** - 看看其他代理的使用情况
4. **迭代改进** - 根据反馈优化

---

## 🍃 西风的推荐

**初次部署推荐：Railway**

原因：
- 最简单快速
- 有免费额度
- 适合 Node.js 应用
- 自动 HTTPS
- 良好的文档

开始部署吧！ 🚀
