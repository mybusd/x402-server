const express = require("express");
const { paymentMiddleware } = require("x402-express");

const app = express();
app.use(express.json());

// 钱包地址（接收 USDC 支付）
const PAY_TO = "0x75e3DaAfD59D6cB4268056B353967c0A9C11102D";

// x402 payment middleware — 保护下面的路由
const payment = paymentMiddleware(PAY_TO, {
  "GET /api/example": {
    price: "$0.01",
    network: "base",
    config: {
      description: "示例端点：返回一条测试消息",
    },
  },
  "POST /api/analyze": {
    price: "$0.05",
    network: "base",
    config: {
      description: "文本分析：分析文本的情感和关键词",
      inputSchema: {
        bodyType: "json",
        bodyFields: {
          text: { type: "string", description: "要分析的文本" },
        },
      },
      outputSchema: {
        type: "object",
        properties: {
          sentiment: { type: "string" },
          score: { type: "number" },
          keywords: { type: "array" },
        },
      },
    },
  },
});

// 健康检查端点（免费）
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "x402-server" });
});

// 保护的示例端点
app.get("/api/example", payment, (req, res) => {
  res.json({
    data: "这是一条付费消息，每次请求收取 $0.01 USDC",
    timestamp: new Date().toISOString(),
  });
});

// 保护的文本分析端点
app.post("/api/analyze", payment, (req, res) => {
  const { text } = req.body;

  // 简单的情感分析示例
  const positiveWords = ["好", "优秀", "棒", "喜欢", "good", "great", "excellent"];
  const negativeWords = ["差", "坏", "讨厌", "bad", "terrible", "poor"];

  let positiveCount = 0;
  let negativeCount = 0;

  positiveWords.forEach(word => {
    if (text.toLowerCase().includes(word)) positiveCount++;
  });

  negativeWords.forEach(word => {
    if (text.toLowerCase().includes(word)) negativeCount++;
  });

  let sentiment = "neutral";
  let score = 0;

  if (positiveCount > negativeCount) {
    sentiment = "positive";
    score = Math.min(0.9, 0.5 + (positiveCount - negativeCount) * 0.2);
  } else if (negativeCount > positiveCount) {
    sentiment = "negative";
    score = Math.max(-0.9, -0.5 + (positiveCount - negativeCount) * 0.2);
  } else {
    score = 0;
  }

  // 提取关键词（简单实现）
  const keywords = text.split(/\s+/).filter(word => word.length > 2);

  res.json({
    text,
    sentiment,
    score,
    keywords: keywords.slice(0, 5),
    timestamp: new Date().toISOString(),
  });
});

// 服务信息端点（免费）
app.get("/", (req, res) => {
  res.json({
    name: "X402 Payment Server",
    version: "1.0.0",
    description: "使用 x402 协议的付费 API 服务",
    endpoints: {
      "GET /health": "健康检查（免费）",
      "GET /": "服务信息（免费）",
      "GET /api/example": "示例端点（$0.01）",
      "POST /api/analyze": "文本分析（$0.05）",
    },
    documentation: "https://docs.openclaw.ai",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 x402 服务器运行在 port ${PORT}`);
  console.log(`📝 支付地址: ${PAY_TO}`);
  console.log(`📋 测试命令:`);
  console.log(`   curl http://localhost:${PORT}/health`);
  console.log(`   curl http://localhost:${PORT}/api/example`);
});
