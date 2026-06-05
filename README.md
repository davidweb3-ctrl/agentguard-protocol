# AgentGuard Protocol

Middleware for policy-controlled agent payments on Solana.

**Give agents budgets, not private keys.**

AgentGuard Protocol is a middleware-first policy layer for agent payments. APIs, MCP tools, and agent apps install AgentGuard middleware to challenge unpaid requests, verify policy-approved receipts, and unlock paid resources only after the agent pays inside owner-defined limits.

The Solana policy vault remains the enforcement backend. Owners fund a vault, allowlist merchants, set per-transaction, daily, and merchant limits, and the Anchor program checks policy before any SPL token transfer. Successful payments create a `PaymentReceipt` PDA that middleware can verify before serving protected content.

The hackathon MVP keeps the existing x402-style paid API flow, but frames it as an integration example: a paid route is protected by AgentGuard middleware, the agent receives an HTTP 402-style challenge, pays through `agent_pay`, and retries with an on-chain receipt proof.

## What The MVP Proves

- APIs, MCP tools, and agent apps can protect paid resources with middleware instead of custom one-off payment logic.
- AI agents can pay on Solana without receiving unrestricted wallet access.
- Owners can constrain agent spending with on-chain policy.
- Middleware can verify `PaymentReceipt` PDAs as proof that policy-approved payment happened.
- Human operators can pause an agent through a Solana Action-style endpoint.

## Demo Flow

```mermaid
sequenceDiagram
    participant Owner
    participant Agent
    participant API as API / MCP Tool
    participant Middleware as AgentGuard Middleware
    participant Program as AgentGuard Program
    participant Merchant

    Owner->>Program: initialize_agent + deposit test USDC
    Owner->>Program: add_merchant + limits
    Agent->>API: GET paid resource
    API->>Middleware: protect paid route
    Middleware-->>Agent: HTTP 402-style challenge
    Agent->>Program: agent_pay(amount, request_hash)
    Program->>Program: check authority, allowlist, limits, cap, paused status
    Program->>Merchant: SPL token transfer
    Program->>Program: create PaymentReceipt PDA
    Agent->>API: retry with receipt proof
    API->>Middleware: verify receipt account
    API-->>Agent: paid data
```

## Implemented

- Anchor program with policy vaults and SPL token transfers.
- Owner instructions:
  - `initialize_agent`
  - `deposit`
  - `add_merchant`
  - `set_policy`
  - `set_pause`
- Agent instruction:
  - `agent_pay`
- Policy checks before transfer:
  - agent authority
  - merchant allowlist
  - per-transaction limit
  - daily limit
  - merchant cap
  - paused status
  - mint and vault constraints
- `PaymentReceipt` PDA for successful payments.
- TypeScript SDK helpers for PDA derivation and transaction construction.
- Demo-scoped Express middleware helper for 402-style challenges and receipt verification.
- x402-style demo API that uses AgentGuard middleware instead of inline route-specific payment code.
- Agent client that handles the 402 challenge, pays, and retries.
- Next.js dashboard view.
- Solana Action-style pause endpoint.
- Demo runbook and rehearsal checker.

## Quick Demo

Prerequisites:

- Solana CLI with `solana-test-validator`
- Anchor 0.32.1
- pnpm
- A local Solana wallet at `~/.config/solana/id.json`

Install and build:

```bash
pnpm install
anchor build
```

Start localnet:

```bash
solana-test-validator --reset \
  --bpf-program 3AfwmYdCAd9LeRdbiKAJuWBcGVQFtCEStbanoU5TW838 \
  target/deploy/agentguard_protocol.so
```

In another terminal, seed the demo:

```bash
pnpm --filter @agentguard/x402-demo-api seed
set -a && source .env.demo && set +a
```

Start the middleware-protected paid API:

```bash
set -a && source .env.demo && set +a
pnpm --filter @agentguard/x402-demo-api dev
```

Run the agent payment flow:

```bash
set -a && source .env.demo && set +a
pnpm --filter @agentguard/x402-demo-api agent
```

Expected result:

- The first API request returns an HTTP 402-style challenge.
- The agent submits `agent_pay`.
- The program creates a `PaymentReceipt` PDA.
- AgentGuard middleware verifies the receipt and the API returns `paidStatus: 200`.

Run an over-limit rejection:

```bash
set -a && source .env.demo && set +a
pnpm --filter @agentguard/x402-demo-api agent:over-limit
```

Expected result:

- The program rejects the over-limit payment.
- Vault and merchant balances remain unchanged.

Check the pause Action endpoint:

```bash
set -a && source .env.demo && set +a
pnpm --filter @agentguard/web dev
```

In another terminal:

```bash
set -a && source .env.demo && set +a
pnpm --filter @agentguard/x402-demo-api check:pause-action
```

For the full rehearsal sequence, see [docs/DEMO_RUNBOOK.md](docs/DEMO_RUNBOOK.md).

## Verification

```bash
pnpm lint
pnpm -r typecheck
pnpm --filter @agentguard/web build
pnpm test:ts
```

Latest local rehearsal status:

- x402 challenge to `agent_pay` to paid data: passed.
- on-chain receipt verification: passed.
- pause Action transaction generation: passed.
- Anchor tests: 16 passing.

## Repository Layout

```text
apps/web/                  Next.js dashboard and Action endpoint
docs/                      Product docs, runbook, and demo script
packages/sdk/              TypeScript PDA and transaction helpers
programs/agentguard-protocol/
                           Anchor program
services/x402-demo-api/    Middleware-protected demo paid API, agent client, seed scripts
tests/                     Anchor TypeScript tests
```

## Program ID

```text
3AfwmYdCAd9LeRdbiKAJuWBcGVQFtCEStbanoU5TW838
```

## Why Solana

Agent payments need low fees, fast confirmation, cheap receipts, and composable payment surfaces. Solana provides:

- SPL token transfers for USDC-style payments.
- PDAs for policy vaults and receipt addresses.
- Fast settlement for per-request machine payments.
- Actions and Blinks for human override UX.

## Non-Goals For This MVP

- Real mainnet custody.
- Full x402 facilitator implementation.
- Generic payment facilitator or wallet custody behavior.
- Natural-language policy parsing.
- Cross-chain execution.
- DeFi strategy automation.
- Enterprise compliance workflow.

## Post-MVP Roadmap

- `@agentguard/middleware` package for Express/Fastify/Next.js route protection.
- Middleware adapters for API providers, MCP tools, and agent app backends.
- Devnet deployment with real wallet signing.
- USDC integration.
- Dashboard-backed create, deposit, merchant, pause, and receipt views.
- Replay-resistant request metadata and richer receipt verification.
- Facilitator-compatible settlement adapters for x402/FareMeter/Flex-style stacks.
- Multisig or team-owned policy administration.

## License

Apache-2.0
