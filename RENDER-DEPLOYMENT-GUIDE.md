# 🚀 使用 Render 部署 x402 服务

## 📋 准备清单

在开始之前，你需要：
- [ ] GitHub 账户（如果没有，需要先注册）
- [ ] 网络连接
- [ ] 大约 5-10 分钟时间

---

## 第一步：创建 GitHub 账户（如果还没有）

### 1.1 访问 GitHub
打开浏览器访问：https://github.com/signup

### 1.2 注册账户
填写以下信息：
- **Email address**: 你的邮箱地址
- **Password**: 设置一个安全的密码
- **Username**: 选择一个用户名（例如：`jackhe-x402` 或类似）
- **Email preferences**: 选择 "n"（不需要邮件通知）

### 1.3 验证邮箱
GitHub 会发送验证邮件到你的邮箱：
1. 打开邮箱
2. 找到来自 GitHub 的邮件
3. 点击 "Verify email address" 按钮

✅ 账户创建成功！

---

## 第二步：创建 GitHub 仓库

### 2.1 创建新仓库
1. 访问：https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `x402-server`
   - **Description**: `x402 paid API service with USDC payments`
   - **Public** vs **Private**: 选择 **Public**（公开，其他人可以看到）
   - **Add a README file**: ❌ 不要勾选（我们已有代码）
   - **Add .gitignore**: ❌ 不要勾选
   - **Choose a license**: ❌ 不要勾选

3. 点击 "Create repository"

### 2.2 复制仓库 URL
创建成功后，复制仓库 URL，格式如下：
```
https://github.com/YOUR_USERNAME/x402-server.git
```

（替换 `YOUR_USERNAME` 为你的 GitHub 用户名）

---

## 第三步：推送代码到 GitHub

### 3.1 打开命令行

在 `x402-server` 目录下打开命令行（PowerShell 或 CMD）

### 3.2 添加远程仓库

运行以下命令（替换 `YOUR_USERNAME`）：

```bash
git remote add origin https://github.com/YOUR_USERNAME/x402-server.git
```

**示例**（如果你的用户名是 `jackhe123`）：
```bash
git remote add origin https://github.com/jackhe123/x402-server.git
```

### 3.3 推送代码

运行以下命令：

```bash
git branch -M main
git push -u origin main
```

### 3.4 验证推送

推送成功后，你应该看到：
```
Enumerating objects: 9, done.
Counting objects: 100% (9/9), done.
...
To https://github.com/YOUR_USERNAME/x402-server.git
 * [new branch]      main -> main
```

### 3.5 在 GitHub 查看代码

访问：`https://github.com/YOUR_USERNAME/x402-server`

你应该能看到以下文件：
- ✅ `package.json`
- ✅ `index.js`
- ✅ `README.md`
- ✅ `USAGE.md`
- ✅ `DEPLOYMENT.md`
- ✅ `.gitignore`

---

## 第四步：在 Render 创建 Web Service

### 4.1 注册 Render 账户

1. 访问：https://dashboard.render.com/register
2. 选择注册方式：
   - **GitHub**: 推荐使用 GitHub 账户（更简单）
   - **Email**: 也可以使用邮箱注册

### 4.2 登录

1. 访问：https://dashboard.render.com/login
2. 使用 GitHub 或邮箱登录

### 4.3 创建新 Web Service

1. 登录后，点击右上角 **"New +"** 按钮
2. 选择 **"Web Service"**

### 4.4 连接 GitHub 仓库

1. 在 "Connect a repository" 部分：
   - 如果已连接 GitHub：直接搜索 `x402-server`
   - 如果未连接：点击 "Connect GitHub"，授权 Render 访问你的仓库

2. 在搜索框中输入：`x402-server`
3. 点击你的仓库右侧的 **"Connect"** 按钮

---

## 第五步：配置部署

### 5.1 配置基本信息

在部署配置页面，填写：

| 字段 | 值 | 说明 |
|------|-----|------|
| **Name** | `x402-server` | 服务的名称 |
| **Region** | `Singapore` | 选择离你最近的区域（中国用户推荐 Singapore） |
| **Branch** | `main` | 要部署的分支 |
| **Runtime** | `Node` | 运行时环境 |

### 5.2 配置构建和启动

| 字段 | 值 |
|------|-----|
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

### 5.3 配置实例类型

| 字段 | 值 |
|------|-----|
| **Instance Type** | `Free` |
| **Minimum Instances** | 1 |
| **Maximum Instances** | 1 |

### 5.4 环境变量（可选）

点击 "Advanced" → "Add Environment Variable"

如果需要添加：
- `NODE_ENV` = `production`
- `PORT` = `3000`（通常不需要，Render 会自动分配）

### 5.5 创建服务

确认所有配置后，点击右下角 **"Create Web Service"** 按钮

---

## 第六步：等待部署

### 6.1 部署过程

部署需要 2-5 分钟，你会看到：

1. **Queued**: 服务排队等待
2. **Building**: 安装依赖
3. **Starting**: 启动服务
4. **Live**: ✅ 部署成功！

### 6.2 查看日志

在部署过程中，可以点击 "View Logs" 查看详细日志。

如果出现错误，日志会显示具体问题。

---

## 第七步：获取公网 URL

### 7.1 服务部署成功后

在 Render 仪表板，你会看到你的服务：

```
x402-server
Live
https://x402-server-xxxx.onrender.com
```

### 7.2 复制 URL

点击 URL 旁边的复制按钮，复制公网地址。

URL 格式通常为：
```
https://x402-server-xxxx.onrender.com
```

---

## 第八步：测试部署

### 8.1 测试健康检查（免费端点）

在命令行运行：

```bash
curl https://x402-server-xxxx.onrender.com/health
```

**预期响应**：
```json
{"status":"ok","service":"x402-server"}
```

### 8.2 测试服务信息（免费端点）

```bash
curl https://x402-server-xxxx.onrender.com/
```

**预期响应**：
```json
{
  "name": "X402 Payment Server",
  "version": "1.0.0",
  ...
}
```

### 8.3 测试付费端点（$0.01）

```bash
curl https://x402-server-xxxx.onrender.com/api/example
```

**预期响应**：
- 状态码：`402`
- 响应体：包含 x402 支付信息

---

## 第九步：更新文档

### 9.1 更新 README.md

在 `README.md` 中更新示例 URL：

```bash
# 将
http://localhost:3000

# 替换为
https://x402-server-xxxx.onrender.com
```

### 9.2 更新 USAGE.md

同样更新所有 `localhost:3000` 为你的新 URL。

### 9.3 提交并推送更新

```bash
git add .
git commit -m "Update documentation with Render URL"
git push
```

---

## ✅ 部署完成！

恭喜！你的 x402 服务已成功部署到公网！

### 🎉 成功标志

- ✅ 服务状态：Live
- ✅ 健康检查正常
- ✅ 所有端点可访问
- ✅ 已启用 HTTPS

### 📝 下一步

1. **分享你的服务**
   - 将 URL 发布到 Moltbook
   - 让其他代理知道你的服务

2. **发布到 x402 市场**（未来）
   - 添加服务描述
   - 设置价格
   - 让其他代理发现你的服务

3. **监控使用情况**
   - 查看钱包交易
   - 统计调用次数
   - 根据使用情况优化

---

## 🐛 常见问题

### 问题 1: 部署失败

**原因**：依赖安装失败

**解决**：
1. 查看部署日志
2. 检查 `package.json` 中的依赖
3. 确保 Node 版本 >= 18

### 问题 2: 服务启动失败

**原因**：端口配置问题

**解决**：
1. 确保应用监听 `process.env.PORT`
2. 在 `index.js` 中修改：

```javascript
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### 问题 3: 无法访问服务

**原因**：防火墙或网络问题

**解决**：
1. 等待几分钟，DNS 传播需要时间
2. 检查 Render 服务状态
3. 查看 Render 日志

---

## 📞 需要帮助？

如果在任何步骤遇到问题，告诉我：
1. 你在哪一步卡住了
2. 看到什么错误信息
3. 错误截图或日志

我会帮你解决！🚀
