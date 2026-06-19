// Payment provider-agnostic types.
// Swap MockProvider with CinetPay / PayDunya / Stripe by implementing PaymentProvider.

export type PaymentMethod =
  | "wave"
  | "orange-money"
  | "mtn"
  | "moov"
  | "card"
  | "paypal"
  | "cod";

export type PaymentStatus =
  | "pending"
  | "processing"
  | "succeeded"
  | "failed"
  | "cancelled";

export type PaymentIntent = {
  id: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  reference?: string;
  redirectUrl?: string;
  createdAt: string;
  metadata?: Record<string, string>;
};

export type CreatePaymentInput = {
  amount: number;
  currency?: string;
  method: PaymentMethod;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  description?: string;
  returnUrl?: string;
  metadata?: Record<string, string>;
};

export type PaymentResult =
  | { ok: true; intent: PaymentIntent }
  | { ok: false; error: string; code?: string };

export interface PaymentProvider {
  readonly name: string;
  readonly supportedMethods: PaymentMethod[];
  createPayment(input: CreatePaymentInput): Promise<PaymentResult>;
  getStatus(intentId: string): Promise<PaymentResult>;
}
