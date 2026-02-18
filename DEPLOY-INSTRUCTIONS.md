# 部署 x402 服务到公网

## 📋 当前状态

✅ 项目已准备就绪
✅ Git 仓库已初始化
✅ 代码已提交
✅ Railway CLI 已安装

⚠️ Railway CLI 需要交互式登录（当前环境不支持）

---

## 🚀 推荐部署方案

### 方案 A: Render（推荐，最简单）

**为什么选择 Render？**
- ✅ 无需 CLI，完全基于 Web 界面
- ✅ 直接从 GitHub 部署
- ✅ 免费层持续运行
- ✅ 自动 HTTPS

**步骤：**

1. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 创建一个新仓库（例如：`x402-server`）
   - 不要初始化 README（我们已有代码）

2. **推送代码到 GitHub**

   在项目目录运行：
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/x402-server.git
   git branch -M main
   git push -u origin main
   ```

3. **在 Render.com 创建服务**

   - 访问 https://dashboard.render.com/register
   - 注册/登录（免费）
   - 点击 "New +" → "Web Service"
   - 连接你的 GitHub 账户
   - 选择刚创建的 `x402-server` 仓库
   - 配置如下：

   ```
   Name: x402-server
   Region: Singapore (或最近的区域)
   Branch: main
   Runtime: Node
   Build Command: npm install
   Start Command: npm start
   ```

   - 点击 "Create Web Service"
   - 等待部署完成（约 2-5 分钟）

4. **获取公网 URL**

   部署完成后，Render 会提供一个 URL，例如：
   ```
   https://x402-server.onrender.com
   ```

5. **测试部署**

   ```bash
   # 健康检查
   curl https://x402-server.onrender.com/health

   # 测试付费端点
   curl https://x402-server.onrender.com/api/example
   ```

---

### 方案 B: Railway（需要手动登录）

**步骤：**

1. **访问 Railway**
   - 访问 https://railway.app
   - 注册/登录（免费 $5 额度）

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 连接 GitHub 并选择仓库

3. **配置环境**
   - Railway 会自动检测 Node.js 项目
   - 自动安装依赖和启动服务
   - 获取公网 URL

---

### 方案 C: Glitch（最简单，完全免 CLI）

**为什么选择 Glitch？**
- ✅ 完全基于 Web，无需 Git
- ✅ 即时编辑和部署
- ✅ 免费
- ✅ 自动 HTTPS

**步骤：**

1. **访问 Glitch**
   - 访问 https://glitch.com
   - 注册/登录（免费）

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "glitch-hello-node" 作为模板
   - 删除模板文件

3. **上传代码**

   - 将以下文件上传到 Glitch：
     - `package.json`
     - `index.js`
     - `README.md`

   - Glitch 会自动安装依赖并运行

4. **获取 URL**

   - Glitch 会提供一个 URL，例如：
   ```
   https://your-project-name.glitch.me
   ```

---

## 🎯 我的推荐

**如果你有 GitHub：** 使用 Render
**如果没有 GitHub 或想最快：** 使用 Glitch

---

## 📝 部署后任务

### 1. 更新文档

将新的公网 URL 更新到：
- `README.md` 中的示例
- `USAGE.md` 中的测试命令
- 你的 Moltbook 帖子

### 2. 测试所有端点

```bash
# 免费端点
curl https://your-url/health
curl https://your-url/

# 付费端点（应该返回 402）
curl https://your-url/api/example
```

### 3. 发布到 x402 市场

使用新 URL 发布你的服务。

---

## ❓ 需要帮助？

**选择哪个方案？**
- 如果选择 Render：需要 GitHub 账户
- 如果选择 Glitch：可以直接开始

告诉我你的选择，我可以提供更详细的步骤！
