import express from "express";

import { createAgentGuardMiddleware } from "./middleware.js";
import type { AgentGuardAuthorization } from "./middleware.js";

const app = express();
const port = Number(process.env.DEMO_API_PORT ?? 8787);
const requireAgentGuardPayment = createAgentGuardMiddleware();

app.use(express.json());

app.get("/paid/weather-alpha", requireAgentGuardPayment, (_req, res) => {
  const authorization = res.locals.agentGuard as AgentGuardAuthorization;

  res.json({
    ok: true,
    proof: authorization.proof,
    data: {
      signal: "paid API response unlocked by AgentGuard receipt",
      source: "weather-alpha",
    },
  });
});

app.listen(port, () => {
  console.log(`AgentGuard middleware demo API listening on ${port}`);
});
