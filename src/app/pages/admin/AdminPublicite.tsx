import React from "react";
import {
  Plus, Trash2, ChevronUp, ChevronDown, Eye, EyeOff, Save, RotateCcw, Image as ImageIcon,
} from "lucide-react";
import {
  loadAdState, saveAdState, resetAdState, AD_PLACEMENTS,
  type AdSlide, type AdCarouselState,
} from "../../data/adCarousel";
import { AdCarousel } from "../../components/AdCarousel";
import { useToast } from "../../contexts/ToastContext";

function uid() {
  return `ad-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function AdminPublicite() {
  const toast = useToast();
  const [state, setState] = React.useState<AdCarouselState>(() => loadAdState());
  const [previewPlacement, setPreviewPlacement] = React.useState(AD_PLACEMENTS[0].value);

  const persist = (next: AdCarouselState) => {
    setState(next);
    saveAdState(next);
  };

  const updateSlide = (id: string, patch: Partial<AdSlide>) => {
    persist({ ...state, slides: state.slides.map((s) => (s.id === id ? { ...s, ...patch } : s)) });
  };

  const addSlide = () => {
    const slide: AdSlide = {
      id: uid(),
      image: "",
      title: "Nouvelle publicité",
      description: "",
      ctaLabel: "Découvrir",
      ctaLink: "/",
      align: "left",
      placement: previewPlacement,
      active: true,
      order: state.slides.length,
    };
    persist({ ...state, slides: [...state.slides, slide] });
    toast.success("Diapo ajoutée");
  };

  const removeSlide = (id: string) => {
    persist({ ...state, slides: state.slides.filter((s) => s.id !== id) });
    toast.success("Diapo supprimée");
  };

  const move = (id: string, dir: -1 | 1) => {
    const slides = [...state.slides].sort((a, b) => a.order - b.order);
    const i = slides.findIndex((s) => s.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= slides.length) return;
    [slides[i].order, slides[j].order] = [slides[j].order, slides[i].order];
    persist({ ...state, slides });
  };

  const onUpload = (id: string, file: File) => {
    if (!file.type.startsWith("image/")) return toast.error("Fichier image requis");
    if (file.size > 5 * 1024 * 1024) return toast.error("Image trop lourde (max 5 Mo)");
    const reader = new FileReader();
    reader.onload = (e) => updateSlide(id, { image: e.target?.result as string });
    reader.readAsDataURL(file);
  };

  const ordered = [...state.slides].sort((a, b) => a.order - b.order);

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A1A] m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
            Carrousel publicitaire
          </h1>
          <p className="text-[#6B6355] text-sm m-0">
            {state.slides.length} diapo(s). Modifications enregistrées et appliquées en direct sur le site.
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={addSlide} className="flex items-center gap-2 bg-[#D4523A] text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#C03F28] transition-colors">
            <Plus size={16} /> Ajouter
          </button>
          <button
            onClick={() => { resetAdState(); setState(loadAdState()); toast.success("Réinitialisé"); }}
            className="flex items-center gap-2 border border-black/15 text-[#1A1A1A] px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-black/5 transition-colors"
          >
            <RotateCcw size={16} /> Réinitialiser
          </button>
        </div>
      </div>

      {/* Réglages globaux */}
      <div className="bg-white border border-black/8 rounded-lg p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-[#1A1A1A] mb-1" style={{ fontSize: "12px", fontWeight: 700 }}>Défilement auto (ms, 0 = off)</span>
          <input type="number" value={state.settings.autoPlayMs}
            onChange={(e) => persist({ ...state, settings: { ...state.settings, autoPlayMs: Number(e.target.value) } })}
            className="w-full px-3 py-2 border border-black/15 rounded-lg text-sm" />
        </label>
        <label className="block">
          <span className="block text-[#1A1A1A] mb-1" style={{ fontSize: "12px", fontWeight: 700 }}>Affichage des images</span>
          <select value={state.settings.fit}
            onChange={(e) => persist({ ...state, settings: { ...state.settings, fit: e.target.value as "cover" | "contain" } })}
            className="w-full px-3 py-2 border border-black/15 rounded-lg text-sm">
            <option value="cover">Plein cadre (recadré)</option>
            <option value="contain">Image entière (non recadrée)</option>
          </select>
        </label>
      </div>

      {/* Aperçu live */}
      <div className="bg-white border border-black/8 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[#1A1A1A] m-0" style={{ fontSize: "14px", fontWeight: 700 }}>Aperçu en direct</h2>
          <select value={previewPlacement} onChange={(e) => setPreviewPlacement(e.target.value)} className="px-3 py-2 border border-black/15 rounded-lg text-sm">
            {AD_PLACEMENTS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </div>
        <div className="overflow-hidden rounded-lg border border-black/10">
          <AdCarousel placement={previewPlacement} />
        </div>
      </div>

      {/* Liste des diapos */}
      <div className="space-y-4">
        {ordered.map((s) => (
          <div key={s.id} className="bg-white border border-black/8 rounded-lg p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Image */}
              <div className="lg:w-56 shrink-0">
                <div className="aspect-[16/9] bg-[#F5F0EB] rounded-lg overflow-hidden flex items-center justify-center mb-2">
                  {s.image ? <img src={s.image} alt="" className="w-full h-full object-cover" /> : <ImageIcon size={28} className="text-black/20" />}
                </div>
                <label className="flex items-center justify-center gap-2 border border-black/15 rounded-lg py-2 text-sm cursor-pointer hover:bg-black/5 transition-colors">
                  <ImageIcon size={14} /> Téléverser
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && onUpload(s.id, e.target.files[0])} />
                </label>
                <input value={s.image} onChange={(e) => updateSlide(s.id, { image: e.target.value })} placeholder="ou URL de l'image"
                  className="w-full mt-2 px-2 py-1.5 border border-black/15 rounded text-xs" />
              </div>

              {/* Champs */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block sm:col-span-2">
                  <span className="block text-[#6B6355] mb-1" style={{ fontSize: "11px" }}>Titre</span>
                  <input value={s.title} onChange={(e) => updateSlide(s.id, { title: e.target.value })} className="w-full px-3 py-2 border border-black/15 rounded-lg text-sm" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="block text-[#6B6355] mb-1" style={{ fontSize: "11px" }}>Description</span>
                  <textarea value={s.description} onChange={(e) => updateSlide(s.id, { description: e.target.value })} rows={2} className="w-full px-3 py-2 border border-black/15 rounded-lg text-sm resize-none" />
                </label>
                <label className="block">
                  <span className="block text-[#6B6355] mb-1" style={{ fontSize: "11px" }}>Texte du bouton (CTA)</span>
                  <input value={s.ctaLabel} onChange={(e) => updateSlide(s.id, { ctaLabel: e.target.value })} className="w-full px-3 py-2 border border-black/15 rounded-lg text-sm" />
                </label>
                <label className="block">
                  <span className="block text-[#6B6355] mb-1" style={{ fontSize: "11px" }}>Lien du bouton</span>
                  <input value={s.ctaLink} onChange={(e) => updateSlide(s.id, { ctaLink: e.target.value })} placeholder="/marketplace ou https://..." className="w-full px-3 py-2 border border-black/15 rounded-lg text-sm" />
                </label>
                <label className="block">
                  <span className="block text-[#6B6355] mb-1" style={{ fontSize: "11px" }}>Emplacement</span>
                  <input list="ad-placements" value={s.placement} onChange={(e) => updateSlide(s.id, { placement: e.target.value })} className="w-full px-3 py-2 border border-black/15 rounded-lg text-sm" />
                  <datalist id="ad-placements">
                    {AD_PLACEMENTS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                  </datalist>
                </label>
                <label className="block">
                  <span className="block text-[#6B6355] mb-1" style={{ fontSize: "11px" }}>Alignement du texte</span>
                  <select value={s.align} onChange={(e) => updateSlide(s.id, { align: e.target.value as AdSlide["align"] })} className="w-full px-3 py-2 border border-black/15 rounded-lg text-sm">
                    <option value="left">Gauche</option>
                    <option value="center">Centre</option>
                    <option value="right">Droite</option>
                  </select>
                </label>
              </div>

              {/* Actions */}
              <div className="flex lg:flex-col items-center gap-2">
                <button onClick={() => move(s.id, -1)} title="Monter" className="p-2 border border-black/10 rounded-lg hover:bg-black/5"><ChevronUp size={16} /></button>
                <button onClick={() => move(s.id, 1)} title="Descendre" className="p-2 border border-black/10 rounded-lg hover:bg-black/5"><ChevronDown size={16} /></button>
                <button onClick={() => updateSlide(s.id, { active: !s.active })} title={s.active ? "Visible" : "Masquée"} className={`p-2 rounded-lg border ${s.active ? "border-[#10B981]/30 text-[#10B981]" : "border-black/10 text-[#6B6355]"} hover:bg-black/5`}>
                  {s.active ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button onClick={() => removeSlide(s.id)} title="Supprimer" className="p-2 border border-[#EF4444]/30 text-[#EF4444] rounded-lg hover:bg-[#EF4444]/5"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "12px" }}>
        <Save size={14} /> Les changements sont enregistrés automatiquement.
      </div>
    </div>
  );
}
