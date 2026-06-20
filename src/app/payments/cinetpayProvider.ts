import type {
  CreatePaymentInput,
  PaymentIntent,
  PaymentProvider,
  PaymentResult,
} from "./types";

// CinetPay integration skeleton.
// Docs: https://docs.cinetpay.com/api/1.0-en/checkout/initialisation
//
// To activate:
//   1. Set VITE_PAYMENT_PROVIDER="cinetpay" in your .env
//   2. Set VITE_CINETPAY_API_KEY, VITE_CINETPAY_SITE_ID, VITE_CINETPAY_NOTIFY_URL
//   3. Re-export `paymentProvider = CinetPayProvider` from src/app/payments/index.ts
//
// Until then, this falls back to a sandbox flow that mirrors the real one but
// resolves synthetically - useful for staging without leaking credentials.

const API_BASE = "https://api-checkout.cinetpay.com/v2/payment";

type CinetPayInitResponse = {
  code: string;
  message: string;
  description?: string;
  data?: {
    payment_token: string;
    payment_url: string;
  };
  api_response_id?: string;
};

const env = (key: string, fallback = ""): string => {
  if (typeof import.meta !== "undefined" && (import.meta as any).env) {
    return (import.meta as any).env[key] || fallback;
  }
  return fallback;
};

function isConfigured(): boolean {
  return Boolean(env("VITE_CINETPAY_API_KEY") && env("VITE_CINETPAY_SITE_ID"));
}

async function initCinetPayCheckout(
  input: CreatePaymentInput,
  transactionId: string
): Promise<{ url: string; token: string } | { error: string }> {
  const body = {
    apikey: env("VITE_CINETPAY_API_KEY"),
    site_id: env("VITE_CINETPAY_SITE_ID"),
    transaction_id: transactionId,
    amount: input.amount,
    currency: input.currency || "XOF",
    description: input.description || "Commande IPPOO Fashion",
    notify_url: env("VITE_CINETPAY_NOTIFY_URL"),
    return_url: input.returnUrl || env("VITE_CINETPAY_RETURN_URL"),
    channels: "ALL",
    lang: "FR",
    metadata: JSON.stringify(input.metadata || {}),
    customer_name: input.customer.name,
    customer_email: input.customer.email,
    customer_phone_number: input.customer.phone,
  };

  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json()) as CinetPayInitResponse;
    if (json.code !== "201" || !json.data) {
      return { error: json.message || "Initialisation CinetPay refusée" };
    }
    return { url: json.data.payment_url, token: json.data.payment_token };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Network error" };
  }
}

export const CinetPayProvider: PaymentProvider = {
  name: "cinetpay",
  supportedMethods: ["wave", "orange-money", "mtn", "moov", "card"],

  async createPayment(input: CreatePaymentInput): Promise<PaymentResult> {
    if (input.amount <= 0) {
      return { ok: false, error: "Montant invalide", code: "invalid_amount" };
    }

    const transactionId = `IPPOO-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    if (!isConfigured()) {
      // Sandbox fallback - pretend the gateway succeeded.
      const intent: PaymentIntent = {
        id: `pi_sandbox_${crypto.randomUUID()}`,
        amount: input.amount,
        currency: input.currency || "XOF",
        method: input.method,
        status: "succeeded",
        reference: transactionId,
        createdAt: new Date().toISOString(),
        metadata: { ...input.metadata, sandbox: "true" },
      };
      return { ok: true, intent };
    }

    const init = await initCinetPayCheckout(input, transactionId);
    if ("error" in init) {
      return { ok: false, error: init.error, code: "gateway_init_failed" };
    }

    const intent: PaymentIntent = {
      id: `pi_${init.token}`,
      amount: input.amount,
      currency: input.currency || "XOF",
      method: input.method,
      status: "pending",
      reference: transactionId,
      redirectUrl: init.url,
      createdAt: new Date().toISOString(),
      metadata: input.metadata,
    };
    return { ok: true, intent };
  },

  async getStatus(intentId: string): Promise<PaymentResult> {
    if (!isConfigured()) {
      return { ok: false, error: "Provider non configuré", code: "not_configured" };
    }
    const body = {
      apikey: env("VITE_CINETPAY_API_KEY"),
      site_id: env("VITE_CINETPAY_SITE_ID"),
      transaction_id: intentId.replace(/^pi_/, ""),
    };
    try {
      const res = await fetch(`${API_BASE}/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      const ok = json?.data?.status === "ACCEPTED";
      const intent: PaymentIntent = {
        id: intentId,
        amount: Number(json?.data?.amount || 0),
        currency: json?.data?.currency || "XOF",
        method: "card",
        status: ok ? "succeeded" : json?.data?.status === "REFUSED" ? "failed" : "pending",
        reference: json?.data?.payment_method,
        createdAt: new Date().toISOString(),
      };
      return { ok: true, intent };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : "Network error" };
    }
  },
};
