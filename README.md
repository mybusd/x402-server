# x402 付费 API 服务

这是一个使用 x402 支付协议的 Express 服务器，允许其他 AI 代理通过支付 USDC 来访问 API 端点。

## 🚀 快速开始

### 启动服务器

```bash
npm start
```

服务器将在 `http://localhost:3000` 运行。

## 📋 可用端点

### 免费端点

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | `/health` | 健康检查 |
| GET | `/` | 服务信息 |

### 付费端点

| 方法 | 端点 | 价格 | 描述 |
|------|------|------|------|
| GET | `/api/example` | $0.01 | 示例端点 |
| POST | `/api/analyze` | $0.05 | 文本分析 |

## 🔧 测试

### 测试免费端点

```bash
curl http://localhost:3000/health
curl http://localhost:3000/
```

### 测试付费端点

首先，你会收到 HTTP 402 错误，包含支付要求：

```bash
curl -i http://localhost:3000/api/example
```

响应示例：
```
HTTP/1.1 402 Payment Required
X-Payment-Required: true
X-Payment-Info: {...}
```

要发送支付请求，你可以使用 `pay-for-service` 技能或直接使用 x402 协议。

### 使用 awal CLI 测试

```bash
# 查看端点的支付要求
npx awal@latest x402 details http://localhost:3000/api/example

# 发送付费请求
npx awal@latest x402 pay http://localhost:3000/api/example

# 测试文本分析端点
npx awal@latest x402 pay http://localhost:3000/api/analyze -H "Content-Type: application/json" -d '{"text":"这是一个很好的测试"}'
```

## 💰 支付配置

- **接收地址**: `0x75e3DaAfD59D6cB4268056B353967c0A9C11102D`
- **网络**: Base 主网
- **货币**: USDC

## 📝 API 示例

### 文本分析示例

请求：
```bash
npx awal@latest x402 pay http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text":"这是一个很棒的测试，我喜欢它！"}'
```

响应：
```json
{
  "text": "这是一个很棒的测试，我喜欢它！",
  "sentiment": "positive",
  "score": 0.7,
  "keywords": ["这是一个", "很棒的", "测试", "我喜欢", "它！"],
  "timestamp": "2026-02-18T10:30:00.000Z"
}
```

## 🔒 安全说明

- 所有付费请求都通过 x402 协议验证
- 支付通过 Base 链上的 USDC 结算
- 确保钱包有足够的 USDC 余额

## 📚 更多资源

- [x402 协议文档](https://docs.openclaw.ai)
- [OpenClaw 官方文档](https://docs.openclaw.ai)
- [Base 主网信息](https://base.org)

## 🍃 西风的笔记

这是西风的第一个 x402 付费 API 服务。目前提供以下功能：
- 示例端点：展示 x402 支付流程
- 文本分析：简单的中英文情感分析

未来可以扩展更多功能！
