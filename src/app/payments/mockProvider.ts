import type {
  CreatePaymentInput,
  PaymentIntent,
  PaymentProvider,
  PaymentResult,
} from "./types";

// Dev-only provider. Simulates network + always succeeds unless amount === 1 (test failure case).
const STORAGE_KEY = "ippoo:payments:v1";

function loadIntents(): Record<string, PaymentIntent> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveIntents(map: Record<string, PaymentIntent>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export const MockProvider: PaymentProvider = {
  name: "mock",
  supportedMethods: ["wave", "orange-money", "mtn", "moov", "card", "cod"],

  async createPayment(input: CreatePaymentInput): Promise<PaymentResult> {
    await new Promise((r) => setTimeout(r, 800));

    if (input.amount <= 0) {
      return { ok: false, error: "Montant invalide", code: "invalid_amount" };
    }
    if (input.amount === 1) {
      return { ok: false, error: "Paiement refusé (test)", code: "card_declined" };
    }

    const intent: PaymentIntent = {
      id: `pi_${crypto.randomUUID()}`,
      amount: input.amount,
      currency: input.currency || "XOF",
      method: input.method,
      status: input.method === "cod" ? "pending" : "succeeded",
      reference: `IPPOO-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      metadata: input.metadata,
    };

    const intents = loadIntents();
    intents[intent.id] = intent;
    saveIntents(intents);

    return { ok: true, intent };
  },

  async getStatus(intentId: string): Promise<PaymentResult> {
    const intents = loadIntents();
    const intent = intents[intentId];
    if (!intent) return { ok: false, error: "Paiement introuvable", code: "not_found" };
    return { ok: true, intent };
  },
};
