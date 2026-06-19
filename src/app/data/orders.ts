// Persisted order history (localStorage-backed). Swap to API when backend lands.
import type { PaymentIntent } from "../payments/types";

const STORAGE_KEY = "ippoo:orders:v1";

export type OrderItem = {
  name: string;
  brand: string;
  image?: string;
  qty: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  userEmail: string | null;
  reference: string;
  createdAt: string;
  status: "paid" | "pending" | "shipped" | "delivered" | "cancelled";
  subtotal: number;
  shipping: number;
  fees: number;
  total: number;
  currency: string;
  paymentMethod: string;
  paymentIntentId: string;
  items: OrderItem[];
};

function loadAll(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAll(orders: Order[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // ignore quota errors
  }
}

export function createOrder(input: {
  intent: PaymentIntent;
  userEmail: string | null;
  subtotal: number;
  shipping: number;
  fees: number;
  total: number;
  items: OrderItem[];
}): Order {
  const order: Order = {
    id: `ord_${crypto.randomUUID()}`,
    userEmail: input.userEmail,
    reference: input.intent.reference || input.intent.id,
    createdAt: input.intent.createdAt,
    status: input.intent.status === "pending" ? "pending" : "paid",
    subtotal: input.subtotal,
    shipping: input.shipping,
    fees: input.fees,
    total: input.total,
    currency: input.intent.currency,
    paymentMethod: input.intent.method,
    paymentIntentId: input.intent.id,
    items: input.items,
  };
  const all = loadAll();
  all.unshift(order);
  saveAll(all);
  return order;
}

export function listOrders(userEmail: string | null): Order[] {
  const all = loadAll();
  if (!userEmail) return all;
  return all.filter((o) => o.userEmail === userEmail || o.userEmail === null);
}

export function getOrder(id: string): Order | undefined {
  return loadAll().find((o) => o.id === id || o.reference === id);
}
