import type { PaymentProvider } from "./types";
import { MockProvider } from "./mockProvider";
import { CinetPayProvider } from "./cinetpayProvider";

// Selected via VITE_PAYMENT_PROVIDER ("mock" | "cinetpay"). Default: mock.
// CinetPayProvider runs a sandbox path when VITE_CINETPAY_* secrets are absent.
const providerName =
  (typeof import.meta !== "undefined" &&
    (import.meta as any).env?.VITE_PAYMENT_PROVIDER) ||
  "mock";

export const paymentProvider: PaymentProvider =
  providerName === "cinetpay" ? CinetPayProvider : MockProvider;

export * from "./types";

// Currency formatting helper, shared with checkout UI.
export function formatXOF(amount: number): string {
  return `${amount.toLocaleString("fr-FR")} FCFA`;
}
