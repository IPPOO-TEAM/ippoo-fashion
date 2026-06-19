import { describe, it, expect } from "vitest";
import {
  loginSchema,
  registerSchema,
  checkoutSchema,
} from "../app/utils/validation";

describe("loginSchema", () => {
  it("accepts valid input", () => {
    const r = loginSchema.safeParse({
      email: "a@b.com",
      password: "12345678",
    });
    expect(r.success).toBe(true);
  });

  it("rejects bad email", () => {
    const r = loginSchema.safeParse({ email: "no", password: "12345678" });
    expect(r.success).toBe(false);
  });

  it("rejects short password", () => {
    const r = loginSchema.safeParse({ email: "a@b.com", password: "123" });
    expect(r.success).toBe(false);
  });
});

describe("registerSchema", () => {
  const valid = {
    prenom: "Aminata",
    nom: "Diallo",
    email: "a@b.com",
    telephone: "+221770000000",
    password: "Abc12345",
    confirmPassword: "Abc12345",
    terms: true as const,
  };

  it("accepts valid input", () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects mismatched passwords", () => {
    const r = registerSchema.safeParse({ ...valid, confirmPassword: "Diff12345" });
    expect(r.success).toBe(false);
  });

  it("requires uppercase + digit in password", () => {
    const r = registerSchema.safeParse({
      ...valid,
      password: "alllower1",
      confirmPassword: "alllower1",
    });
    expect(r.success).toBe(false);
  });

  it("requires terms acceptance", () => {
    const r = registerSchema.safeParse({ ...valid, terms: false as unknown as true });
    expect(r.success).toBe(false);
  });
});

describe("checkoutSchema", () => {
  it("requires a valid payment method", () => {
    const r = checkoutSchema.safeParse({
      prenom: "A",
      nom: "B",
      email: "x@y.com",
      telephone: "770000000",
      adresse: "Rue 12",
      ville: "Dakar",
      pays: "Sénégal",
      paymentMethod: "bitcoin" as unknown as "wave",
    });
    expect(r.success).toBe(false);
  });
});
