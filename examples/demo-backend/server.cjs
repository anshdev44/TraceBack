const express = require("express");
const { TraceBack } = require("@traceback/sdk");

TraceBack.init({
  serviceName: "traceback-demo-backend",
  apiKey: "demo-api-key",
  endpoint: "http://localhost:4318",
  environment: "development",
  enabled: true,
  debug: true,
});

const app = express();

app.use(TraceBack.middleware());

app.get("/health", (_req, res) => {
  res.json({ success: true });
});

app.get("/products", (_req, res) => {
  res.json([
    { id: 1, name: "Demo Product 1", price: 19.99 },
    { id: 2, name: "Demo Product 2", price: 29.99 },
    { id: 3, name: "Demo Product 3", price: 39.99 },
  ]);
});

app.get("/slow", (_req, res) => {
  setTimeout(() => {
    res.json({ success: true, message: "Slow response" });
  }, 3000);
});

app.get("/error", (_req, res) => {
  res.status(500).json({ success: false, error: "Demo server error" });
});

app.listen(3000, () => {
  console.log("TraceBack demo backend listening on port 3000");
});
