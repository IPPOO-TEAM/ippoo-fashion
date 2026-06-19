import React from "react";
import { Pencil } from "lucide-react";
import { Link } from "react-router";
import { useSection, useSiteContent } from "../../cms/SiteContentContext";
import { useAuth } from "../../contexts/AuthContext";
import type { CmsSection } from "../../cms/types";

type RenderArgs = { section: CmsSection };
type Props = {
  pageId: string;
  slotId: string;
  fallback?: Partial<CmsSection>;
  children?: (args: RenderArgs) => React.ReactNode;
  className?: string;
};

export function EditableSection({ pageId, slotId, fallback, children, className }: Props) {
  const sectionRaw = useSection(pageId, slotId);
  const { state } = useSiteContent();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const hasOverride = !!state.pages[pageId]?.[slotId];

  const section: CmsSection = { ...(fallback ?? {}), ...sectionRaw };

  if (!section.isVisible) return null;
  if (!hasOverride && !children) return null;

  return (
    <div className={`relative group ${className ?? ""}`}>
      {isAdmin && (
        <Link
          to={`/admin/page-builder/${pageId}?slot=${slotId}`}
          className="absolute top-2 right-2 z-30 p-2 bg-[#D4523A] text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#B8451F]"
          title="&Eacute;diter cette section"
        >
          <Pencil size={14} />
        </Link>
      )}
      {children ? children({ section }) : <DefaultSectionRenderer section={section} />}
    </div>
  );
}

function DefaultSectionRenderer({ section }: { section: CmsSection }) {
  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {section.imageUrl && (
          <img src={section.imageUrl} alt={section.imageAlt ?? ""} className="w-full h-64 object-cover rounded-xl mb-6" />
        )}
        {section.badge && (
          <span
            className="inline-block px-3 py-1 bg-[#E8A830]/20 text-[#B8451F] rounded-full text-xs font-semibold mb-3 uppercase tracking-wider"
            dangerouslySetInnerHTML={{ __html: section.badge }}
          />
        )}
        {section.title && (
          <h2
            className="text-[#1A1A1A] m-0 mb-3"
            dangerouslySetInnerHTML={{ __html: section.title }}
          />
        )}
        {section.subtitle && (
          <p className="text-[#6B6355] m-0 mb-4" dangerouslySetInnerHTML={{ __html: section.subtitle }} />
        )}
        {section.description && (
          <p className="text-[#1A1A1A] m-0 mb-6" dangerouslySetInnerHTML={{ __html: section.description }} />
        )}
        {section.ctaLabel && section.ctaHref && (
          section.ctaHref.startsWith("/") ? (
            <Link
              to={section.ctaHref}
              className="inline-block px-6 py-3 bg-[#D4523A] text-white rounded-lg font-semibold hover:bg-[#B8451F] transition-colors"
              dangerouslySetInnerHTML={{ __html: section.ctaLabel }}
            />
          ) : (
            <a
              href={section.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-[#D4523A] text-white rounded-lg font-semibold hover:bg-[#B8451F] transition-colors"
              dangerouslySetInnerHTML={{ __html: section.ctaLabel }}
            />
          )
        )}
      </div>
    </section>
  );
}
