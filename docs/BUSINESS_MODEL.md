# Business Model

## Thesis

Agent spending will become infrastructure, not just a wallet feature.

Autonomous agents will need to pay for APIs, data, model calls, storage, messaging, compute, and on-chain services. Giving every agent unrestricted wallet access is too risky. AgentGuard Protocol turns agent payments into a controlled, auditable, policy-governed workflow that starts where paid resources are unlocked: middleware.

The business opportunity is to become the middleware-first policy and receipt layer for autonomous agent spending on Solana.

## Target Customers

### Agent Builders

Teams building autonomous agents that need to buy APIs, data, compute, or services.

They need:

- wallet-safe payment authority
- spending limits
- audit trails
- programmable merchant controls
- emergency pause

### API Providers

Paid API providers that want to accept agent payments.

They need:

- verifiable payment proofs
- reusable route protection middleware
- low-friction Solana settlement
- protection against fake payment claims

### DAO And Treasury Operators

DAOs and teams that want agents to automate operations without exposing treasury keys.

They need:

- delegated spending budgets
- daily and per-merchant caps
- receipts for accountability
- human override controls

### Trading, Ops, And Automation Bots

Bots that pay for data feeds, infrastructure, alerts, market data, or execution services.

They need:

- predictable cost controls
- allowlisted vendors
- spending visibility
- fast payment settlement

### Agent Wallet And Framework Providers

Wallets, agent SDKs, and orchestration frameworks that want safer payment primitives.

They need:

- embeddable spending policies
- SDK-level integration
- receipts and account state
- reusable Solana-native components

## Pain Points

Current agent payment flows have a dangerous authority model:

- Agent receives a private key or broad wallet permission.
- Agent can pay any address unless the app adds off-chain checks.
- Paid APIs and MCP tools must trust the client or build custom verification.
- Owners lack a fast, composable pause mechanism.
- Teams have poor auditability for autonomous payments.

AgentGuard shifts the control point on-chain:

- The owner defines the budget.
- The program enforces policy before transfer.
- The receipt PDA proves what happened.
- The API or MCP middleware verifies the receipt before unlocking data.
- The owner can pause the agent.

## Product Packaging

### Open-Source Protocol

The base Solana program, SDK, and demo middleware remain open-source.

Purpose:

- build trust
- attract agent builders
- encourage integrations
- make the protocol composable

### AgentGuard Middleware

The first post-MVP product should be `@agentguard/middleware`.

Initial surfaces:

- Express route protection
- Fastify and Next.js adapters
- MCP server middleware
- receipt verification helpers
- 402-style challenge builders

Why it comes first:

- API unlock decisions already happen in middleware.
- API and MCP providers need drop-in verification before they need a full dashboard.
- x402/FareMeter/Flex stacks can keep handling negotiation, schemes, wallets, or settlement while AgentGuard handles policy authorization and receipt proof.

### Developer SDK

TypeScript helpers for:

- PDA derivation
- transaction builders
- middleware challenge handling
- receipt verification
- policy configuration

Potential paid layer:

- advanced SDK support
- hosted analytics
- managed policy templates

### Hosted Dashboard

A hosted web app for teams that do not want to run their own policy UI.

Features:

- create policy vaults
- configure merchants
- set limits
- pause agents
- view receipts
- monitor denied payments
- export audit logs

### API Provider Toolkit

Reusable integration templates for paid APIs and MCP tools.

Features:

- middleware installation examples
- challenge generation
- receipt verification
- merchant configuration
- webhook support
- optional facilitator-compatible settlement adapters

### Enterprise Policy Hosting

Managed deployment and support for teams running higher-value agents.

Features:

- dedicated policy environments
- role-based access
- multisig administration
- alerts and monitoring
- custom limits and approval workflows

## Revenue Model

### SaaS Per Workspace

Charge teams for hosted dashboard access.

Example:

- free tier for local development
- paid team tier for multiple agents and merchants
- enterprise tier for policy hosting and support

### Per-Agent Fee

Charge based on the number of active policy-managed agents.

Why it works:

- maps to customer value
- easy for agent teams to understand
- scales with adoption

### Payment Volume Fee

Charge a small platform fee only for hosted or facilitator-integrated flows where AgentGuard operates the infrastructure.

Why it works:

- aligns revenue with usage
- fits API marketplace and facilitator-compatible settlement
- can remain optional for self-hosted open-source users

### Premium Monitoring And Alerts

Charge for operational features:

- anomaly detection
- failed payment alerts
- merchant risk flags
- budget threshold notifications
- audit exports

### Enterprise Policy Hosting

Charge for managed infrastructure and support.

Useful for:

- DAOs
- trading teams
- infrastructure providers
- companies running high-value autonomous agents

## Go-To-Market

### Phase 1: Middleware For API, MCP, And Agent Builders

Target API providers, MCP tool builders, and agent app teams that need a drop-in way to protect paid resources.

Tactics:

- ship `@agentguard/middleware` from the demo helper
- provide Express, Fastify, Next.js, and MCP examples
- publish middleware-first paid API walkthroughs
- support hackathon and devrel integrations

### Phase 2: Solana Agent Builders

Target builders who already need agent wallets, agent SDKs, or autonomous workflows.

Tactics:

- provide SDK examples for `agent_pay`
- publish policy vault setup templates
- partner with x402 ecosystem builders
- make "accept agent payments safely" the core pitch

### Phase 3: DAOs And Automation Teams

Target teams that want agents to operate with delegated budgets.

Tactics:

- dashboards for treasury-safe agent spending
- audit exports
- pause and approval flows
- multisig administration

### Phase 4: Wallets And Agent Frameworks

Integrate AgentGuard as a policy layer inside larger agent systems.

Tactics:

- SDK integrations
- reference adapters
- co-marketing with agent wallet/framework teams
- protocol-level composability

## Competitive Positioning

AgentGuard is not:

- an AI wallet
- a trading bot
- a DeFi strategy engine
- a full x402 facilitator
- a generalized agent framework

AgentGuard is:

- middleware for policy-controlled agent payments
- a spending firewall
- a policy vault
- a receipt layer
- a human override path
- a Solana-native control plane for agent payments

This positioning keeps the scope focused and makes AgentGuard complementary to wallets, x402 facilitators, API marketplaces, and agent frameworks.

## Business Risks

### Agent Payment Adoption Is Early

Risk:

The market may take time to mature.

Mitigation:

- start with developer tooling
- support middleware-first paid resource flows
- integrate with early Solana agent builders
- keep the protocol open-source and composable

### Wallets May Add Native Limits

Risk:

Wallets may implement their own agent spending controls.

Mitigation:

- focus on on-chain enforcement and receipt proofs
- position as infrastructure wallets can integrate
- build API provider verification and analytics

### Facilitator Stacks May Add Policy

Risk:

x402, FareMeter, Flex, or other facilitator stacks may bundle policy, settlement, and verification.

Mitigation:

- make AgentGuard the middleware and policy module for Solana settlement
- expose reusable middleware, SDK, and receipt primitives
- integrate rather than compete directly

## 30/60/90 Day Roadmap

### First 30 Days

- Extract the demo helper into `@agentguard/middleware`.
- Ship Express route protection and receipt verification examples.
- Publish a middleware-first architecture guide.
- Deploy MVP to devnet.
- Improve receipt verification and request metadata.

### First 60 Days

- Add Fastify, Next.js, and MCP server adapters.
- Add real USDC support.
- Add merchant removal and withdrawal flows.
- Add payment history and receipt views.
- Add wallet-connected dashboard actions.

### First 90 Days

- Add alerting for denied payments and budget thresholds.
- Add multisig owner support.
- Add policy templates for common agent workflows.
- Add hosted dashboard alpha.
- Partner with Solana agent builders and paid API providers.
- Build facilitator-compatible adapters for x402/FareMeter/Flex-style stacks.

## Success Metrics

Developer metrics:

- middleware installs
- SDK installs
- demo runs
- GitHub stars and forks
- number of protected API or MCP integrations

Protocol metrics:

- active agent profiles
- active merchants
- successful payments
- denied payments
- total payment volume

Business metrics:

- hosted dashboard signups
- active team workspaces
- paid agents
- payment volume through hosted integrations
- enterprise pilots

## Summary

AgentGuard Protocol can start as an open-source Solana primitive and grow into a hosted policy platform for autonomous agent spending.

The core wedge is narrow and urgent:

> Agents can pay, but only inside owner-defined on-chain policies.

The long-term business is the middleware and control layer for agentic payment infrastructure.
