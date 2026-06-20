// Lightweight observability shim.
// If VITE_SENTRY_DSN is set AND @sentry/browser is installed, we lazy-load and
// initialise it. Otherwise we expose a no-op API so callers don't need to
// branch. The ErrorBoundary calls captureException() through window.__SENTRY__,
// which we populate after init.

type CaptureExtra = Record<string, unknown>;

type SentryLike = {
  captureException: (err: unknown, ctx?: { extra?: CaptureExtra }) => void;
  captureMessage: (msg: string, level?: string) => void;
};

declare global {
  interface Window {
    __SENTRY__?: SentryLike;
  }
}

let initPromise: Promise<void> | null = null;

export function initObservability(): Promise<void> {
  if (initPromise) return initPromise;
  const dsn = import.meta.env?.VITE_SENTRY_DSN as string | undefined;
  if (!dsn || typeof window === "undefined") {
    initPromise = Promise.resolve();
    return initPromise;
  }
  initPromise = (async () => {
    try {
      const Sentry = await import("@sentry/browser");
      Sentry.init({
        dsn,
        environment: import.meta.env?.MODE,
        tracesSampleRate: 0.1,
      });
      window.__SENTRY__ = {
        captureException: (err, ctx) => Sentry.captureException(err, ctx),
        captureMessage: (msg, level) => Sentry.captureMessage(msg, level as any),
      };
    } catch {
      // Sentry not installed - keep the no-op shim.
    }
  })();
  return initPromise;
}

export function captureException(err: unknown, extra?: CaptureExtra): void {
  if (typeof window !== "undefined" && window.__SENTRY__) {
    try {
      window.__SENTRY__.captureException(err, { extra });
    } catch {
      // ignore
    }
  }
  if (import.meta.env?.DEV) {
    console.error("[observability]", err, extra);
  }
}
