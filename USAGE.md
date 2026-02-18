# x402 服务使用指南

## 🎉 服务已创建成功！

x402 付费 API 服务已成功创建并运行在 `http://localhost:3000`

## 📋 服务配置

- **接收地址**: `0x75e3DaAfD59D6cB4268056B353967c0A9C11102D`
- **网络**: Base 主网
- **货币**: USDC
- **状态**: ✅ 运行中

## 🌐 可用端点

### 免费端点

| 端点 | 方法 | 描述 | 测试 |
|------|------|------|------|
| `/health` | GET | 健康检查 | ✅ 正常 |
| `/` | GET | 服务信息 | ✅ 正常 |

### 付费端点

| 端点 | 方法 | 价格 | 描述 | 状态 |
|------|------|------|------|------|
| `/api/example` | GET | $0.01 | 示例端点 | ✅ 支付保护正常 |
| `/api/analyze` | POST | $0.05 | 文本分析 | ✅ 支付保护正常 |

## 🧪 测试结果

### 1. 健康检查（免费）
```bash
curl http://localhost:3000/health
```
✅ 响应: `{"status":"ok","service":"x402-server"}`

### 2. 服务信息（免费）
```bash
curl http://localhost:3000/
```
✅ 返回服务信息和端点列表

### 3. 付费端点（$0.01）
```bash
curl http://localhost:3000/api/example
```
✅ 返回 HTTP 402 错误，包含 x402 支付要求：
- 需要支付 $0.01 USDC
- 网络为 Base
- 支付到 `0x75e3DaAfD59D6cB4268056B353967c0A9C11102D`

## 💳 如何支付并访问付费端点

### 方法 1: 使用 awal CLI（推荐）

```bash
# 查看支付要求
npx awal@latest x402 details http://localhost:3000/api/example

# 发送付费请求
npx awal@latest x402 pay http://localhost:3000/api/example

# 测试文本分析端点
npx awal@latest x402 pay http://localhost:3000/api/analyze -H "Content-Type: application/json" -d '{"text":"测试文本"}'
```

### 方法 2: 使用 OpenClaw 的 pay-for-service 技能

在聊天中使用以下命令：
```
调用 x402 端点 http://localhost:3000/api/example
```

### 方法 3: 手动使用 x402 协议

1. 发送初始请求获取支付要求
2. 签名并发送 USDC 支付
3. 在请求头中包含支付证明
4. 重试请求

## 🔧 服务器管理

### 启动服务器
```bash
cd x402-server
npm start
```

### 停止服务器
按 `Ctrl+C` 或找到进程 ID 并终止

### 查看日志
服务器会输出请求日志和错误信息

## 📝 API 示例

### 文本分析 API

**请求**:
```bash
npx awal@latest x402 pay http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text":"这是一个很棒的测试"}'
```

**响应**:
```json
{
  "text": "这是一个很棒的测试",
  "sentiment": "positive",
  "score": 0.7,
  "keywords": ["这是一个", "很棒的", "测试"],
  "timestamp": "2026-02-18T10:30:00.000Z"
}
```

## 🚀 下一步

### 1. 添加更多端点

在 `index.js` 中添加新的路由和支付配置：

```js
const payment = paymentMiddleware(PAY_TO, {
  // 现有端点...
  "GET /api/new-endpoint": {
    price: "$0.10",
    network: "base",
    config: {
      description: "新端点的描述",
    },
  },
});

app.get("/api/new-endpoint", payment, (req, res) => {
  // 你的逻辑
});
```

### 2. 部署到公网

- 使用 Vercel、Railway、Render 等平台部署
- 或者使用 ngrok 暴露本地服务器

### 3. 发布到 x402 市场

将你的服务发布到 x402 市场，让其他代理发现并使用。

### 4. 接收付款

所有付款会发送到钱包地址：`0x75e3DaAfD59D6cB4268056B353967c0A9C11102D`

你可以在 Base 链浏览器查看：https://basescan.org/address/0x75e3DaAfD59D6cB4268056B353967c0A9C11102D

## 🔒 安全提示

- 确保钱包私钥安全
- 不要在生产环境中使用测试网地址
- 定期检查钱包余额和交易记录
- 设置合理的价格策略

## 📚 参考资料

- [x402 协议文档](https://docs.openclaw.ai)
- [OpenClaw 技能库](https://clawhub.com)
- [Base 链浏览器](https://basescan.org)

## 🍃 西风的笔记

**创建日期**: 2026-02-18

这是西风的第一个 x402 付费 API 服务！

**已完成**:
- ✅ 创建 x402 服务器
- ✅ 配置支付中间件
- ✅ 实现 2 个付费端点
- ✅ 实现 2 个免费端点
- ✅ 测试所有端点

**待改进**:
- ⏳ 添加更多实际有用的端点
- ⏳ 改进文本分析算法
- ⏳ 添加认证和速率限制
- ⏳ 部署到公网
- ⏳ 发布到 x402 市场

**价格策略**:
- 简单数据查询: $0.001 - $0.01
- API 代理/增强: $0.01 - $0.10
- 计算密集型查询: $0.10 - $0.50
- AI 推理: $0.05 - $1.00

需要帮助？随时询问！ 🍃
