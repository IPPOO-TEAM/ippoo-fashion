import React from "react";
import { useParams, useSearchParams, Link, useNavigate } from "react-router";
import { Search, Eye, EyeOff, RotateCcw, ExternalLink, ChevronRight, Download, Upload as UploadIcon } from "lucide-react";
import { PAGE_REGISTRY, PAGE_BY_ID, GROUPS } from "../../cms/pageRegistry";
import { useSiteContent } from "../../cms/SiteContentContext";
import { ImagePicker } from "../../components/cms/ImagePicker";
import type { CmsSection } from "../../cms/types";

export function AdminPageBuilder() {
  const { pageId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { state, getSection, updateSection, resetSection, resetPage, updateGlobal, exportJson, importJson, resetAll } = useSiteContent();
  const [search, setSearch] = React.useState("");
  const [activeGroup, setActiveGroup] = React.useState<string>("Principal");
  const focusSlot = searchParams.get("slot");

  const page = pageId ? PAGE_BY_ID[pageId] : null;

  const filteredPages = PAGE_REGISTRY.filter((p) => {
    const matchSearch = search ? p.label.toLowerCase().includes(search.toLowerCase()) || p.path.includes(search) : true;
    const matchGroup = search ? true : p.group === activeGroup;
    return matchSearch && matchGroup;
  });

  if (!page) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-[#1A1A1A] m-0">Page Builder &mdash; CMS Complet</h1>
            <p className="text-[#6B6355] m-0 text-sm">
              {PAGE_REGISTRY.length} pages &eacute;ditables &middot; cliquez sur une page pour modifier ses sections
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/admin/medias"
              className="px-4 py-2 bg-white border border-black/10 text-[#1A1A1A] rounded-lg text-sm font-semibold"
            >
              Biblioth&egrave;que m&eacute;dias
            </Link>
            <Link
              to="/admin/page-builder/_global"
              className="px-4 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-semibold"
            >
              R&eacute;glages globaux
            </Link>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {GROUPS.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGroup(g)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                activeGroup === g && !search ? "bg-[#D4523A] text-white" : "bg-white border border-black/10 text-[#6B6355]"
              }`}
              dangerouslySetInnerHTML={{ __html: g }}
            />
          ))}
        </div>

        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher une page..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-black/8 rounded-lg text-sm outline-none focus:border-[#D4523A]"
          />
        </div>

        <div className="bg-white border border-black/8 rounded-lg divide-y divide-black/8">
          {filteredPages.map((p) => {
            const overrideCount = Object.keys(state.pages[p.id] ?? {}).length;
            return (
              <Link
                key={p.id}
                to={`/admin/page-builder/${p.id}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FA] transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold text-[#1A1A1A] m-0 truncate"
                    dangerouslySetInnerHTML={{ __html: p.label }}
                  />
                  <p className="text-xs text-[#6B6355] m-0 truncate">{p.path}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {overrideCount > 0 && (
                    <span className="px-2 py-0.5 bg-[#E8A830]/20 text-[#B8451F] text-xs rounded-full font-semibold">
                      {overrideCount} modif{overrideCount > 1 ? "s" : ""}
                    </span>
                  )}
                  <span className="text-xs text-[#6B6355]" dangerouslySetInnerHTML={{ __html: p.group }} />
                  <ChevronRight size={14} className="text-[#6B6355]" />
                </div>
              </Link>
            );
          })}
        </div>

        <BackupPanel exportJson={exportJson} importJson={importJson} resetAll={resetAll} />
      </div>
    );
  }

  if (pageId === "_global") {
    return <GlobalSettings global={state.global} update={updateGlobal} onBack={() => navigate("/admin/page-builder")} />;
  }

  const slots = Object.keys(page.sections).sort(
    (a, b) => (page.sections[a]?.order ?? 0) - (page.sections[b]?.order ?? 0)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Link to="/admin/page-builder" className="text-[#6B6355] hover:text-[#D4523A]">
          Pages
        </Link>
        <ChevronRight size={14} className="text-[#6B6355]" />
        <span className="text-[#1A1A1A] font-semibold" dangerouslySetInnerHTML={{ __html: page.label }} />
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-[#1A1A1A] m-0" dangerouslySetInnerHTML={{ __html: page.label }} />
          <p className="text-[#6B6355] m-0 text-sm">{page.path}</p>
        </div>
        <div className="flex gap-2">
          <a
            href={page.path}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 bg-white border border-black/10 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-[#F8F9FA]"
          >
            <ExternalLink size={14} /> Voir la page
          </a>
          <button
            onClick={() => {
              if (window.confirm("R&eacute;initialiser toutes les sections ?")) resetPage(page.id);
            }}
            className="px-3 py-2 bg-white border border-[#EF4444] text-[#EF4444] rounded-lg text-sm font-semibold flex items-center gap-2"
          >
            <RotateCcw size={14} /> R&eacute;initialiser la page
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {slots.map((slotId) => (
          <SectionEditor
            key={slotId}
            pageId={page.id}
            slotId={slotId}
            section={getSection(page.id, slotId)}
            onChange={(patch) => updateSection(page.id, slotId, patch)}
            onReset={() => resetSection(page.id, slotId)}
            highlighted={focusSlot === slotId}
          />
        ))}
      </div>
    </div>
  );
}

function SectionEditor({
  pageId,
  slotId,
  section,
  onChange,
  onReset,
  highlighted,
}: {
  pageId: string;
  slotId: string;
  section: CmsSection;
  onChange: (patch: Partial<CmsSection>) => void;
  onReset: () => void;
  highlighted?: boolean;
}) {
  const [expanded, setExpanded] = React.useState(!!highlighted);

  React.useEffect(() => {
    if (highlighted) setExpanded(true);
  }, [highlighted]);

  return (
    <div
      className={`bg-white border rounded-lg overflow-hidden transition-colors ${
        highlighted ? "border-[#D4523A] ring-2 ring-[#D4523A]/20" : "border-black/8"
      }`}
    >
      <div className="flex items-center justify-between p-4">
        <button onClick={() => setExpanded((e) => !e)} className="flex-1 text-left">
          <p className="text-xs uppercase tracking-wider text-[#6B6355] m-0">Section</p>
          <p className="text-sm font-bold text-[#1A1A1A] m-0">
            {slotId} {section.title ? <span className="text-[#6B6355] font-normal">&mdash; {stripHtml(section.title)}</span> : null}
          </p>
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onChange({ isVisible: !section.isVisible })}
            className={`p-2 rounded-lg ${section.isVisible ? "bg-[#10B981]/15 text-[#10B981]" : "bg-black/5 text-[#6B6355]"}`}
            title={section.isVisible ? "Visible" : "Masqu&eacute;e"}
          >
            {section.isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
          </button>
          <button onClick={onReset} className="p-2 rounded-lg bg-black/5 text-[#6B6355]" title="R&eacute;initialiser">
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="p-4 border-t border-black/8 grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#F8F9FA]/50">
          <Field label="Titre" value={section.title} onChange={(v) => onChange({ title: v })} />
          <Field label="Sous-titre" value={section.subtitle} onChange={(v) => onChange({ subtitle: v })} />
          <Field label="Badge" value={section.badge} onChange={(v) => onChange({ badge: v })} />
          <Field label="Texte CTA" value={section.ctaLabel} onChange={(v) => onChange({ ctaLabel: v })} />
          <Field label="Lien CTA" value={section.ctaHref} onChange={(v) => onChange({ ctaHref: v })} />
          <Field
            label="Ordre"
            type="number"
            value={String(section.order)}
            onChange={(v) => onChange({ order: Number(v) || 0 })}
          />
          <div className="md:col-span-2">
            <FieldTextarea label="Description" value={section.description} onChange={(v) => onChange({ description: v })} />
          </div>
          <div className="md:col-span-2">
            <ImagePicker label="Image" value={section.imageUrl} onChange={(v) => onChange({ imageUrl: v })} />
          </div>
          <Field label="Texte alternatif" value={section.imageAlt} onChange={(v) => onChange({ imageAlt: v })} />
          <input type="hidden" name="page" value={pageId} />
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value?: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">{label}</label>
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-black/10 rounded-lg text-sm outline-none focus:border-[#D4523A] bg-white"
      />
    </div>
  );
}

function FieldTextarea({ label, value, onChange }: { label: string; value?: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">{label}</label>
      <textarea
        rows={3}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-black/10 rounded-lg text-sm outline-none focus:border-[#D4523A] bg-white resize-y"
      />
    </div>
  );
}

function stripHtml(s: string) {
  return s.replace(/<[^>]*>/g, "").replace(/&[a-z]+;/g, " ");
}

function GlobalSettings({
  global,
  update,
  onBack,
}: {
  global: ReturnType<typeof useSiteContent>["state"]["global"];
  update: ReturnType<typeof useSiteContent>["updateGlobal"];
  onBack: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <button onClick={onBack} className="text-[#6B6355] hover:text-[#D4523A]">
          Pages
        </button>
        <ChevronRight size={14} className="text-[#6B6355]" />
        <span className="text-[#1A1A1A] font-semibold">R&eacute;glages globaux</span>
      </div>
      <h1 className="text-[#1A1A1A] m-0">Param&egrave;tres du site</h1>
      <div className="bg-white border border-black/8 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Nom du site" value={global.siteName} onChange={(v) => update({ siteName: v })} />
        <Field label="Tagline header" value={global.headerTagline} onChange={(v) => update({ headerTagline: v })} />
        <Field label="Couleur primaire" value={global.primaryColor} onChange={(v) => update({ primaryColor: v })} />
        <Field label="Couleur secondaire" value={global.secondaryColor} onChange={(v) => update({ secondaryColor: v })} />
        <div className="md:col-span-2">
          <FieldTextarea label="Texte footer" value={global.footerText} onChange={(v) => update({ footerText: v })} />
        </div>
        <div className="md:col-span-2">
          <ImagePicker label="Logo" value={global.logoUrl} onChange={(v) => update({ logoUrl: v })} />
        </div>
        <div className="md:col-span-2">
          <ImagePicker label="Favicon" value={global.faviconUrl} onChange={(v) => update({ faviconUrl: v })} />
        </div>
      </div>
    </div>
  );
}

function BackupPanel({
  exportJson,
  importJson,
  resetAll,
}: {
  exportJson: () => string;
  importJson: (s: string) => boolean;
  resetAll: () => void;
}) {
  const [importText, setImportText] = React.useState("");
  const [status, setStatus] = React.useState<string | null>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ippoo-cms-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (file: File) => {
    const r = new FileReader();
    r.onload = () => {
      const ok = importJson(String(r.result));
      setStatus(ok ? "Import r&eacute;ussi" : "Erreur d'import");
      setTimeout(() => setStatus(null), 2000);
    };
    r.readAsText(file);
  };

  return (
    <div className="bg-white border border-black/8 rounded-lg p-4 space-y-3">
      <h3 className="text-[#1A1A1A] m-0 text-sm font-bold uppercase tracking-wider">Sauvegarde & restauration</h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleExport}
          className="px-3 py-2 bg-[#1A1A1A] text-white rounded-lg text-xs font-semibold flex items-center gap-2"
        >
          <Download size={14} /> Exporter JSON
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="px-3 py-2 bg-white border border-black/10 rounded-lg text-xs font-semibold flex items-center gap-2"
        >
          <UploadIcon size={14} /> Importer JSON
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleImportFile(f);
          }}
        />
        <button
          onClick={() => {
            if (window.confirm("R&eacute;initialiser TOUT le CMS ?")) resetAll();
          }}
          className="px-3 py-2 bg-white border border-[#EF4444] text-[#EF4444] rounded-lg text-xs font-semibold"
        >
          R&eacute;initialiser tout
        </button>
      </div>
      <div>
        <textarea
          rows={3}
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          placeholder="Ou collez un JSON ici..."
          className="w-full px-3 py-2 border border-black/10 rounded-lg text-xs font-mono outline-none focus:border-[#D4523A]"
        />
        <button
          onClick={() => {
            const ok = importJson(importText);
            setStatus(ok ? "Import r&eacute;ussi" : "JSON invalide");
            setTimeout(() => setStatus(null), 2000);
          }}
          disabled={!importText.trim()}
          className="mt-2 px-3 py-2 bg-[#D4523A] text-white rounded-lg text-xs font-semibold disabled:opacity-50"
        >
          Importer le texte
        </button>
      </div>
      {status && <p className="text-xs text-[#10B981] m-0" dangerouslySetInnerHTML={{ __html: status }} />}
    </div>
  );
}
