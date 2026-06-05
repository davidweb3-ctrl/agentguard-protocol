import type { NextFunction, Request, RequestHandler, Response } from "express";

import {
  buildPaymentChallenge,
  loadDemoConfig,
  parseProofHeader,
  validatePaymentProof,
} from "./protocol.js";
import type {
  DemoConfig,
  PaymentChallenge,
  PaymentProof,
  ProofValidationOptions,
} from "./protocol.js";

export interface AgentGuardAuthorization {
  challenge: PaymentChallenge;
  proof: PaymentProof;
}

export interface AgentGuardMiddlewareOptions {
  config?: DemoConfig | (() => DemoConfig);
  proofHeader?: string;
}

export interface AuthorizePaymentInput {
  config: DemoConfig;
  proofHeaderValue?: string;
}

export type PaymentAuthorizationResult =
  | {
      authorized: true;
      challenge: PaymentChallenge;
      proof: PaymentProof;
    }
  | {
      authorized: false;
      challenge: PaymentChallenge;
      errorDetail?: string;
    };

export function createAgentGuardMiddleware(
  options: AgentGuardMiddlewareOptions = {}
): RequestHandler {
  const proofHeader = options.proofHeader ?? "x-agentguard-proof";

  return async (req: Request, res: Response, next: NextFunction) => {
    const result = await authorizePayment({
      config: resolveConfig(options.config),
      proofHeaderValue: req.header(proofHeader),
    });

    if (!result.authorized) {
      res
        .status(402)
        .json(
          result.errorDetail
            ? { ...result.challenge, errorDetail: result.errorDetail }
            : result.challenge
        );
      return;
    }

    res.locals.agentGuard = {
      challenge: result.challenge,
      proof: result.proof,
    } satisfies AgentGuardAuthorization;

    next();
  };
}

export async function authorizePayment(
  input: AuthorizePaymentInput
): Promise<PaymentAuthorizationResult> {
  const challenge = buildPaymentChallenge(input.config);
  const proof = parseProofHeader(input.proofHeaderValue);

  if (!proof) {
    return {
      authorized: false,
      challenge,
    };
  }

  const verified = await verifyPaymentReceipt(proof, challenge, {
    rpcUrl: input.config.rpcUrl,
    verifyOnchainReceipt: input.config.verifyOnchainReceipt,
  });

  if (!verified) {
    return {
      authorized: false,
      challenge,
      errorDetail: "Invalid AgentGuard proof.",
    };
  }

  return {
    authorized: true,
    challenge,
    proof,
  };
}

export async function verifyPaymentReceipt(
  proof: PaymentProof,
  challenge: PaymentChallenge,
  options: ProofValidationOptions = {}
) {
  return validatePaymentProof(proof, challenge, options);
}

function resolveConfig(config: AgentGuardMiddlewareOptions["config"]) {
  if (typeof config === "function") {
    return config();
  }

  return config ?? loadDemoConfig();
}
