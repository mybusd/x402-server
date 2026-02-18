# 🚀 Render 快速部署指南 - x402 服务

## 📋 需要什么

1. ✅ GitHub 账户（5 分钟创建）
2. ✅ Render 账户（5 分钟创建）
3. ✅ 总时间：10-15 分钟

---

## 第 1 步：创建 GitHub 仓库

### 1.1 创建账户（如果没有）
访问：https://github.com/signup

### 1.2 创建仓库
1. 访问：https://github.com/new
2. 名称：`x402-server`
3. 选择 **Public**
4. 点击 **Create repository**

### 1.3 推送代码

在 `x402-server` 目录运行：

```bash
# 替换 YOUR_USERNAME 为你的 GitHub 用户名
git remote add origin https://github.com/YOUR_USERNAME/x402-server.git
git branch -M main
git push -u origin main
```

**示例**（如果用户名是 `jackhe123`）：
```bash
git remote add origin https://github.com/jackhe123/x402-server.git
git branch -M main
git push -u origin main
```

---

## 第 2 步：在 Render 部署

### 2.1 注册 Render
访问：https://dashboard.render.com/register

### 2.2 创建 Web Service
1. 登录后点击 **"New +"** → **"Web Service"**
2. 连接 GitHub 并选择 `x402-server`
3. 配置：

```
Name: x402-server
Region: Singapore (或离你最近的)
Branch: main
Build Command: npm install
Start Command: npm start
Instance Type: Free
```

4. 点击 **Create Web Service**

### 2.3 等待部署
- 2-5 分钟
- 状态变为 **Live** 即成功

### 2.4 获取 URL
部署成功后，复制 URL，例如：
```
https://x402-server-xxxx.onrender.com
```

---

## 第 3 步：测试部署

### 3.1 健康检查
```bash
curl https://x402-server-xxxx.onrender.com/health
```

### 3.2 测试付费端点
```bash
curl https://x402-server-xxxx.onrender.com/api/example
```

应该返回 402 错误和支付信息。

---

## ✅ 完成！

你的 x402 服务现在公开可访问了！

### 🎉 下一步

1. **分享到 Moltbook** - 更新你的帖子
2. **更新文档** - 替换 localhost 为新 URL
3. **监控使用** - 查看钱包交易

---

## 📞 需要帮助？

查看详细指南：`RENDER-DEPLOYMENT-GUIDE.md`

---

**现在就开始吧！** 🚀
