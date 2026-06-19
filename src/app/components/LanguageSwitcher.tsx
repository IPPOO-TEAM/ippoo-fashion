import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";
import { SUPPORTED_LANGS } from "../i18n";

const LABELS: Record<string, string> = {
  fr: "FR",
  en: "EN",
};

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { i18n } = useTranslation();
  const current = i18n.resolvedLanguage || "fr";

  return (
    <div
      className="inline-flex items-center gap-1 border border-black/10 rounded"
      role="group"
      aria-label="Choix de langue"
    >
      {!compact && (
        <Globe className="w-3.5 h-3.5 ml-2 text-[#6B6355]" aria-hidden="true" />
      )}
      {SUPPORTED_LANGS.map((lng) => (
        <button
          key={lng}
          onClick={() => i18n.changeLanguage(lng)}
          aria-pressed={current === lng}
          className={`px-2.5 py-1 uppercase tracking-[0.1em] transition-colors ${
            current === lng
              ? "bg-[#1A1A1A] text-white"
              : "text-[#6B6355] hover:text-[#1A1A1A]"
          }`}
          style={{ fontSize: "10px", fontWeight: 700 }}
        >
          {LABELS[lng] ?? lng.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
