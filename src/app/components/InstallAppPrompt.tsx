import React from "react";
import { X, Download, Share } from "lucide-react";

// Import résilient : si FASHION.png n'est pas (encore) présent dans src/imports,
// import.meta.glob renvoie un objet vide au lieu de casser le build. Le logo est
// utilisé automatiquement dès qu'il est ajouté.
const _iconModules = import.meta.glob("../../imports/FASHION.png", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const appIcon: string = Object.values(_iconModules)[0] || "";

/**
 * Bannière flottante d'installation de l'application (PWA).
 *
 * - Définit le logo FASHION comme favicon + icône d'app (apple-touch-icon)
 *   et injecte dynamiquement un manifeste web pointant vers ce logo.
 * - Capture l'évènement natif `beforeinstallprompt` (Android / Chrome desktop)
 *   pour déclencher une VRAIE installation au clic.
 * - Sur iOS (pas de beforeinstallprompt), affiche les instructions « Partager ».
 * - Apparaît quelques secondes après le chargement, une seule fois (mémorisé).
 */

const DISMISS_KEY = "ippoo:pwa:dismissed:v1";
const SHOW_DELAY_MS = 6000;

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (window.navigator as any).standalone === true
  );
}

function isIOS(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent) && !(window as any).MSStream;
}

/** Pose le favicon + l'icône d'app et un manifeste pointant vers le logo. */
function installAppIconAndManifest() {
  if (typeof document === "undefined" || !appIcon) return;
  const href = new URL(appIcon, window.location.origin).href;

  const setLink = (rel: string, extra: Record<string, string> = {}) => {
    let link = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.rel = rel;
      document.head.appendChild(link);
    }
    link.href = href;
    Object.entries(extra).forEach(([k, v]) => link!.setAttribute(k, v));
  };

  setLink("icon", { type: "image/png" });
  setLink("apple-touch-icon");

  // theme-color
  let theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!theme) {
    theme = document.createElement("meta");
    theme.name = "theme-color";
    document.head.appendChild(theme);
  }
  theme.content = "#1A1A1A";

  // iOS web app meta
  const setMeta = (name: string, content: string) => {
    let m = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
    if (!m) {
      m = document.createElement("meta");
      m.name = name;
      document.head.appendChild(m);
    }
    m.content = content;
  };
  setMeta("apple-mobile-web-app-capable", "yes");
  setMeta("apple-mobile-web-app-status-bar-style", "black-translucent");
  setMeta("apple-mobile-web-app-title", "IPPOO FASHION");

  // Manifeste dynamique (Blob)
  try {
    const manifest = {
      name: "IPPOO FASHION",
      short_name: "IPPOO",
      description: "Marketplace & magazine de mode africaine premium.",
      start_url: "/",
      scope: "/",
      display: "standalone",
      background_color: "#F5F0EB",
      theme_color: "#1A1A1A",
      icons: [
        { src: href, sizes: "192x192", type: "image/png", purpose: "any" },
        { src: href, sizes: "512x512", type: "image/png", purpose: "any maskable" },
      ],
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" });
    const url = URL.createObjectURL(blob);
    let link = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "manifest";
      document.head.appendChild(link);
    }
    link.href = url;
  } catch {
    // ignore
  }
}

export function InstallAppPrompt() {
  const [visible, setVisible] = React.useState(false);
  const [showIOSHelp, setShowIOSHelp] = React.useState(false);
  const deferredRef = React.useRef<BeforeInstallPromptEvent | null>(null);

  React.useEffect(() => {
    installAppIconAndManifest();

    if (isStandalone()) return; // déjà installée
    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (dismissed) return;

    let timer: ReturnType<typeof setTimeout>;

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      deferredRef.current = e as BeforeInstallPromptEvent;
      timer = setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    };

    const onInstalled = () => {
      setVisible(false);
      try {
        window.localStorage.setItem(DISMISS_KEY, "1");
      } catch {
        /* ignore */
      }
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);

    // iOS : pas de beforeinstallprompt -> afficher l'aide après le délai
    if (isIOS()) {
      timer = setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const handleInstall = async () => {
    const deferred = deferredRef.current;
    if (deferred) {
      await deferred.prompt();
      const { outcome } = await deferred.userChoice;
      deferredRef.current = null;
      if (outcome === "accepted") {
        setVisible(false);
      } else {
        dismiss();
      }
      return;
    }
    if (isIOS()) {
      setShowIOSHelp((s) => !s);
      return;
    }
    dismiss();
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Installer l'application IPPOO FASHION"
      className="fixed left-1/2 -translate-x-1/2 bottom-4 z-[3000] w-[min(420px,calc(100vw-2rem))] animate-[slideUp_0.4s_ease]"
      style={{ animationName: "ippooSlideUp" }}
    >
      <style>{`@keyframes ippooSlideUp{from{opacity:0;transform:translate(-50%,24px)}to{opacity:1;transform:translate(-50%,0)}}`}</style>
      <div className="bg-white shadow-2xl border border-black/10 overflow-hidden">
        <div className="flex items-start gap-3 p-4">
          {appIcon ? (
            <img src={appIcon} alt="IPPOO FASHION" className="w-12 h-12 object-cover rounded-xl shrink-0 border border-black/10" />
          ) : (
            <div className="w-12 h-12 rounded-xl shrink-0 bg-[#D4523A] flex items-center justify-center text-white" style={{ fontSize: "20px", fontWeight: 700 }}>I</div>
          )}
          <div className="flex-1 min-w-0">
            <div className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>
              Installer IPPOO FASHION
            </div>
            <p className="text-[#6B6355] m-0 mt-0.5" style={{ fontSize: "12px", lineHeight: 1.5 }}>
              Accédez à la mode africaine premium en un tap, même hors ligne.
            </p>
          </div>
          <button
            onClick={dismiss}
            aria-label="Fermer"
            className="text-[#6B6355] hover:text-[#1A1A1A] transition-colors shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {showIOSHelp && (
          <div className="px-4 pb-2 -mt-1">
            <div className="bg-[#F5F0EB] p-3 text-[#6B6355]" style={{ fontSize: "11px", lineHeight: 1.6 }}>
              Sur iPhone : appuyez sur <Share size={11} className="inline align-text-bottom" /> <strong>Partager</strong>,
              puis <strong>« Sur l'écran d'accueil »</strong>.
            </div>
          </div>
        )}

        <div className="flex gap-2 px-4 pb-4">
          <button
            onClick={handleInstall}
            className="flex-1 flex items-center justify-center gap-2 bg-[#1A1A1A] text-white py-3 uppercase tracking-[0.12em] hover:bg-black transition-colors"
            style={{ fontSize: "12px", fontWeight: 700 }}
          >
            <Download size={15} /> Installer
          </button>
          <button
            onClick={dismiss}
            className="px-4 text-[#6B6355] hover:text-[#1A1A1A] uppercase tracking-[0.1em] transition-colors"
            style={{ fontSize: "11px", fontWeight: 700 }}
          >
            Plus tard
          </button>
        </div>
      </div>
    </div>
  );
}
