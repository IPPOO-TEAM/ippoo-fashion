import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { AuthProvider, useAuth } from "../app/contexts/AuthContext";

function wrapper({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}

beforeEach(() => {
  // Clear localStorage before each test
  localStorage.clear();
});

describe("AuthContext", () => {
  it("registers, persists, and logs in", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });

    // Wait for initial load to complete
    await waitFor(() => expect(result.current.isLoading).toBe(false), { timeout: 5000 });
    expect(result.current.isAuthenticated).toBe(false);

    await act(async () => {
      const r = await result.current.register({
        email: "test@ippoo.com",
        password: "Abc12345",
        name: "Test User",
      });
      expect(r.ok).toBe(true);
    });

    await waitFor(() => expect(result.current.isAuthenticated).toBe(true));
    expect(result.current.user?.email).toBe("test@ippoo.com");

    await act(async () => {
      await result.current.logout();
    });
    await waitFor(() => expect(result.current.isAuthenticated).toBe(false));

    await act(async () => {
      const r = await result.current.login("test@ippoo.com", "Abc12345");
      expect(r.ok).toBe(true);
    });
    await waitFor(() => expect(result.current.isAuthenticated).toBe(true));
  });

  it("rejects wrong password", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false), { timeout: 5000 });

    await act(async () => {
      await result.current.register({
        email: "x@y.com",
        password: "RightPass1",
        name: "X",
      });
    });
    await act(async () => {
      await result.current.logout();
    });

    await act(async () => {
      const r = await result.current.login("x@y.com", "WrongPass1");
      expect(r.ok).toBe(false);
      expect(r.error).toMatch(/incorrect/i);
    });
  });

  it("prevents duplicate emails", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false), { timeout: 5000 });

    await act(async () => {
      await result.current.register({
        email: "dup@ippoo.com",
        password: "Pass12345",
        name: "First",
      });
    });
    await act(async () => {
      await result.current.logout();
    });

    await act(async () => {
      const r = await result.current.register({
        email: "dup@ippoo.com",
        password: "Pass12345",
        name: "Second",
      });
      expect(r.ok).toBe(false);
    });
  });
});
