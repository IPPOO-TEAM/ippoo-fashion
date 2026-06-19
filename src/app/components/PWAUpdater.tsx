import React from "react";

// PWA disabled in this environment — component renders nothing.
export function PWAUpdater() {
  const [needRefresh, setNeedRefresh] = React.useState(false);
  const updateSW: ((reload?: boolean) => Promise<void>) | null = null;

  if (!needRefresh) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[2000] bg-[#1A1A1A] text-white px-5 py-3 shadow-2xl flex items-center gap-4"
      style={{ fontSize: "13px" }}
    >
      <span>Nouvelle version disponible.</span>
      <button
        onClick={() => updateSW?.(true)}
        className="bg-[#F97316] px-3 py-1 uppercase tracking-[0.1em]"
        style={{ fontSize: "11px", fontWeight: 700 }}
      >
        Recharger
      </button>
      <button
        onClick={() => setNeedRefresh(false)}
        className="text-white/60 hover:text-white"
        aria-label="Ignorer"
      >
        ×
      </button>
    </div>
  );
}
