# Middleware-First Architecture

## Why The Direction Changed

External architecture feedback from Corbits / Pontus Andersson clarified the strongest integration point:

> Focus everything on middleware. The facilitator does not matter as much as you think.

That feedback changes the product emphasis, not the Solana backend. AgentGuard should be easiest to adopt where paid resources are already enforced: API routes, MCP tools, and agent app backends. Those surfaces need a simple way to ask for payment, verify that policy-approved payment happened, and unlock the resource.

## What Stays The Same

- The Anchor program remains the policy enforcement backend.
- Owners still fund policy vaults and configure agent authority, merchant allowlists, per-transaction limits, daily limits, merchant caps, and paused status.
- `agent_pay` still checks policy before token transfer CPI.
- Successful payments still create a `PaymentReceipt` PDA derived from `agentProfile` and `requestHash`.
- Rejected payments still do not move funds.
- The SDK remains the source for PDA derivation and transaction construction.
- The localnet MVP demo remains the proof path.

## What Changes

- The first product surface becomes AgentGuard middleware, not a vault UI or facilitator-like settlement service.
- Paid APIs and MCP tools should read as "route protected by AgentGuard middleware."
- x402-style flows become one compatible payment negotiation pattern, not the whole product identity.
- Facilitator integration moves to secondary compatibility work.
- The post-MVP package direction is `@agentguard/middleware`, backed by the existing SDK and Solana program.

## Middleware-First Flow

```text
Agent
  -> API / MCP tool
  -> AgentGuard middleware
  -> policy check
  -> payment / receipt verification
  -> API unlock
```

Expanded:

1. The agent calls a paid API route or MCP tool.
2. AgentGuard middleware builds a payment challenge from route policy, merchant, amount, mint, agent profile, and request hash.
3. If no valid proof is present, middleware returns a 402-style challenge.
4. The agent submits `agent_pay` through the AgentGuard program.
5. The program enforces agent authority, merchant allowlist, per-transaction limit, daily limit, merchant cap, mint and vault constraints, and paused status before any token transfer.
6. After a successful transfer, the program creates the `PaymentReceipt` PDA.
7. The agent retries the API or MCP call with the receipt proof.
8. Middleware verifies the receipt PDA, request hash, merchant, and amount before the route unlocks the paid resource.

## Relationship To x402, FareMeter, And Flex

x402, FareMeter, and Flex can handle payment negotiation, middleware patterns, schemes, settlement, wallet flows, or facilitator roles.

AgentGuard should handle policy authorization and receipt proof:

- Is this agent allowed to pay this merchant?
- Is the amount inside per-transaction, daily, and merchant limits?
- Is the policy paused?
- Did an on-chain `PaymentReceipt` prove that a policy-approved payment happened for this request?

This makes AgentGuard complementary to those stacks. They can decide how a paid request is negotiated or settled; AgentGuard decides whether the agent is allowed to spend and provides a Solana-native receipt that the protected service can verify.

## Why Facilitator Integration Is Secondary

A full facilitator has to own broad protocol negotiation, settlement orchestration, wallet compatibility, supported schemes, and operational uptime. That is not the narrowest wedge for AgentGuard.

The narrower wedge is stronger:

- Middleware is where API unlock decisions already happen.
- Receipt verification is immediately useful to API and MCP providers.
- Policy checks are AgentGuard's differentiated primitive.
- Facilitator-compatible adapters can be added later without making AgentGuard compete with payment facilitators.

## Minimal Public API Sketch

This repo now keeps the first middleware helper inside `services/x402-demo-api/src/middleware.ts`. A post-MVP package can expose the same shape as `@agentguard/middleware`:

```ts
import {
  authorizePayment,
  createAgentGuardMiddleware,
  verifyPaymentReceipt,
} from "@agentguard/middleware";

const requirePayment = createAgentGuardMiddleware({
  agentProfile,
  merchant,
  amount,
  mint,
  rpcUrl,
});

app.get("/paid/weather-alpha", requirePayment, (_req, res) => {
  res.json({ ok: true, data: paidData });
});

const authorization = await authorizePayment({
  request,
  routePolicy,
});

const receiptOk = await verifyPaymentReceipt({
  receiptPda,
  agentProfile,
  requestHash,
  merchant,
  amount,
  rpcUrl,
});
```

The current demo helper is intentionally smaller: it wraps the existing demo challenge and receipt verification logic rather than inventing a new payment system.

## Non-Goals And Safety Boundaries

- AgentGuard is not a full x402 facilitator.
- AgentGuard is not a generic AI wallet or smart wallet.
- AgentGuard is not a custody product and should not claim mainnet custody readiness.
- AgentGuard is not a DeFi bot or strategy automation engine.
- Middleware must not unlock paid resources without verifying policy-approved receipt proof.
- Program payment logic must keep all policy checks before token transfer CPI.
- PDA seeds must stay consistent across program, SDK, tests, and demo scripts.
- Receipt uniqueness should continue to derive from `agentProfile` and `requestHash`.
- Production hardening, audits, multisig controls, stronger replay domains, and broader pause controls are post-MVP work.
