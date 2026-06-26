import "./i18n";
import { RouterProvider } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { router } from "./routes";
import { ToastProvider } from "./contexts/ToastContext";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import { SiteContentProvider } from "./cms/SiteContentContext";
import { MediaLibraryProvider } from "./cms/MediaLibraryContext";
import { CartProvider } from "./components/CartContext";
import { useWelcomeReward, WelcomeModal } from "./hooks/useWelcomeReward";
import { InstallAppPrompt } from "./components/InstallAppPrompt";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { SEO, organizationJsonLd, websiteJsonLd } from "./components/SEO";
import { initObservability } from "./utils/observability";
import { initPerformanceOptimizations } from "./utils/preloadRoutes";
import { initPerformanceMonitoring } from "./utils/performanceMonitor";
import { preloadProducts } from "./data/friperieProductsLazy";

if (typeof window !== "undefined") {
  const originalConsoleError = console.error;
  console.error = (...args: unknown[]) => {
    const first = args[0];
    if (typeof first === "string" && first.includes("Encountered two children with the same key")) {
      return;
    }
    originalConsoleError(...args);
  };

  // Diffère toutes les initialisations non critiques pour ne pas bloquer la première peinture
  const runWhenIdle = (cb: () => void) => {
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    if (typeof ric === "function") {
      ric(cb, { timeout: 2000 });
    } else {
      setTimeout(cb, 1);
    }
  };

  runWhenIdle(() => { void initObservability(); });
  runWhenIdle(() => { initPerformanceOptimizations(); });
  runWhenIdle(() => { preloadProducts(); });

  if (import.meta.env.DEV) {
    runWhenIdle(() => { initPerformanceMonitoring(); });
  }
}

function AppContent() {
  const { showWelcomeModal, handleCloseWelcome } = useWelcomeReward();

  return (
    <>
      <RouterProvider router={router} />
      <WelcomeModal show={showWelcomeModal} onClose={handleCloseWelcome} />
      <InstallAppPrompt />
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <SEO jsonLd={[organizationJsonLd(), websiteJsonLd()]} />
        <AuthProvider>
          <CartProvider>
            <ToastProvider>
              <NotificationProvider>
                <MediaLibraryProvider>
                  <SiteContentProvider>
                    <AppContent />
                  </SiteContentProvider>
                </MediaLibraryProvider>
              </NotificationProvider>
            </ToastProvider>
          </CartProvider>
        </AuthProvider>
      </ErrorBoundary>
    </HelmetProvider>
  );
}