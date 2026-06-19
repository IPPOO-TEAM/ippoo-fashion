import { Link } from "react-router";
import { Home, Search, ArrowLeft } from "lucide-react";
import { SEO } from "../components/SEO";

export function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#F8F5F0] px-6 py-20">
      <SEO title="Page introuvable" description="La page que vous cherchez n'existe pas ou plus." noindex />
      <div className="max-w-xl w-full text-center">
        <div
          className="text-[#B86B5A] mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(96px, 18vw, 180px)",
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
          }}
        >
          404
        </div>
        <div
          className="h-px w-16 bg-[#D4B68A] mx-auto mb-6"
          aria-hidden="true"
        />
        <h1
          className="text-[#1A1A1A] mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(24px, 4vw, 32px)",
            fontWeight: 700,
          }}
        >
          Page introuvable
        </h1>
        <p
          className="text-[#6B6355] mb-10 max-w-md mx-auto"
          style={{ fontSize: "15px", lineHeight: 1.6 }}
        >
          La page que vous cherchez a peut-&ecirc;tre &eacute;t&eacute; d&eacute;plac&eacute;e,
          renomm&eacute;e ou n&apos;existe plus. V&eacute;rifiez l&apos;adresse ou
          revenez &agrave; l&apos;accueil.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-[#B86B5A] text-white px-7 py-3.5 uppercase tracking-[0.12em] hover:bg-[#9d5746] transition-colors"
            style={{ fontSize: "12px", fontWeight: 700 }}
          >
            <Home className="w-4 h-4" />
            Accueil
          </Link>
          <Link
            to="/marketplace"
            className="inline-flex items-center justify-center gap-2 border border-[#1A1A1A]/15 text-[#1A1A1A] px-7 py-3.5 uppercase tracking-[0.12em] hover:bg-[#1A1A1A] hover:text-white transition-colors"
            style={{ fontSize: "12px", fontWeight: 700 }}
          >
            <Search className="w-4 h-4" />
            Marketplace
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 text-[#6B6355] px-4 py-3.5 uppercase tracking-[0.12em] hover:text-[#1A1A1A] transition-colors"
            style={{ fontSize: "12px", fontWeight: 700 }}
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>
        </div>
      </div>
    </div>
  );
}
