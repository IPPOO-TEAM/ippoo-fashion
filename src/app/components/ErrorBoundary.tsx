import React from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

type ErrorBoundaryProps = {
  children: React.ReactNode;
  fallback?: (error: Error, reset: () => void) => React.ReactNode;
};

type ErrorBoundaryState = {
  error: Error | null;
};

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo) {
    if (typeof window !== "undefined" && (window as any).__SENTRY__) {
      try {
        (window as any).__SENTRY__.captureException(error, { extra: info });
      } catch {
        // ignore
      }
    }
    if (import.meta?.env?.DEV) {
      console.error("[ErrorBoundary]", error, info);
    }
  }

  reset = () => {
    this.setState({ error: null });
  };

  override render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    if (this.props.fallback) return this.props.fallback(error, this.reset);

    return <DefaultErrorFallback error={error} reset={this.reset} />;
  }
}

function DefaultErrorFallback({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const isDev = !!import.meta?.env?.DEV;

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#F8F5F0] px-6 py-20">
      <div className="max-w-xl w-full text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#B86B5A]/10 mb-6">
          <AlertTriangle className="w-8 h-8 text-[#B86B5A]" />
        </div>

        <h1
          className="text-[#1A1A1A] mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(24px, 4vw, 32px)",
            fontWeight: 700,
          }}
        >
          Une erreur est survenue
        </h1>
        <p
          className="text-[#6B6355] mb-6 max-w-md mx-auto"
          style={{ fontSize: "15px", lineHeight: 1.6 }}
        >
          D&eacute;sol&eacute;, quelque chose s&apos;est mal pass&eacute;. Vous pouvez
          r&eacute;essayer ou retourner &agrave; l&apos;accueil.
        </p>

        {isDev && (
          <pre
            className="text-left bg-[#1A1A1A] text-[#F87171] p-4 rounded mb-6 overflow-x-auto"
            style={{ fontSize: "11px", lineHeight: 1.5 }}
          >
            {error.message}
            {error.stack && `\n\n${error.stack.split("\n").slice(0, 6).join("\n")}`}
          </pre>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 bg-[#B86B5A] text-white px-7 py-3.5 uppercase tracking-[0.12em] hover:bg-[#9d5746] transition-colors"
            style={{ fontSize: "12px", fontWeight: 700 }}
          >
            <RotateCcw className="w-4 h-4" />
            R&eacute;essayer
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 border border-[#1A1A1A]/15 text-[#1A1A1A] px-7 py-3.5 uppercase tracking-[0.12em] hover:bg-[#1A1A1A] hover:text-white transition-colors"
            style={{ fontSize: "12px", fontWeight: 700 }}
          >
            <Home className="w-4 h-4" />
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}
