import React from "react";
import { Upload, Link2, Image as ImageIcon, X, Check, Trash2 } from "lucide-react";
import { useMediaLibrary } from "../../cms/MediaLibraryContext";

type Props = {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
};

export function ImagePicker({ value, onChange, label }: Props) {
  const { assets, addUpload, addUrl, remove } = useMediaLibrary();
  const [tab, setTab] = React.useState<"library" | "upload" | "url">("library");
  const [urlInput, setUrlInput] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [open, setOpen] = React.useState(false);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File) => {
    setError(null);
    try {
      const a = await addUpload(file);
      onChange(a.url);
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur upload");
    }
  };

  const handleUrl = () => {
    if (!urlInput.trim()) return;
    const a = addUrl(urlInput.trim());
    onChange(a.url);
    setUrlInput("");
    setOpen(false);
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-xs font-semibold text-[#1A1A1A]">{label}</label>}
      <div className="flex items-center gap-3">
        <div className="w-20 h-20 bg-[#F8F9FA] border border-black/10 rounded-lg overflow-hidden flex items-center justify-center">
          {value ? (
            <img src={value} alt="" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon size={24} className="text-[#6B6355]" />
          )}
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="px-3 py-2 bg-[#D4523A] text-white rounded-lg text-xs font-semibold hover:bg-[#B8451F] transition-colors"
          >
            Choisir une image
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="px-3 py-2 bg-white border border-black/10 text-[#6B6355] rounded-lg text-xs font-semibold hover:bg-[#F8F9FA] transition-colors"
            >
              Retirer
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div
            className="bg-white rounded-xl w-full max-w-3xl max-h-[80vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-black/8">
              <h3 className="font-bold text-[#1A1A1A] m-0">S&eacute;lectionner une image</h3>
              <button onClick={() => setOpen(false)} className="p-1 hover:bg-black/5 rounded">
                <X size={18} />
              </button>
            </div>
            <div className="flex border-b border-black/8">
              {[
                { id: "library", label: "Biblioth&egrave;que", icon: ImageIcon },
                { id: "upload", label: "Upload", icon: Upload },
                { id: "url", label: "URL", icon: Link2 },
              ].map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id as typeof tab)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm transition-colors ${
                      active ? "text-[#D4523A] border-b-2 border-[#D4523A] font-semibold" : "text-[#6B6355]"
                    }`}
                  >
                    <Icon size={16} />
                    <span dangerouslySetInnerHTML={{ __html: t.label }} />
                  </button>
                );
              })}
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {tab === "library" && (
                <>
                  {assets.length === 0 ? (
                    <p className="text-sm text-[#6B6355] text-center py-8">
                      Biblioth&egrave;que vide. Importez une image via Upload ou URL.
                    </p>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {assets.map((a) => (
                        <div key={a.id} className="group relative aspect-square bg-[#F8F9FA] rounded-lg overflow-hidden border border-black/10">
                          <img src={a.url} alt={a.name} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                            <button
                              onClick={() => {
                                onChange(a.url);
                                setOpen(false);
                              }}
                              className="p-2 bg-white rounded-full hover:bg-[#D4523A] hover:text-white transition-colors"
                              title="Utiliser"
                            >
                              <Check size={14} />
                            </button>
                            <button
                              onClick={() => remove(a.id)}
                              className="p-2 bg-white rounded-full hover:bg-[#EF4444] hover:text-white transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
              {tab === "upload" && (
                <div
                  className="border-2 border-dashed border-black/15 rounded-lg p-8 text-center"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const f = e.dataTransfer.files[0];
                    if (f) void handleUpload(f);
                  }}
                >
                  <Upload size={32} className="mx-auto text-[#6B6355] mb-3" />
                  <p className="text-sm text-[#1A1A1A] mb-1">Glissez une image ici</p>
                  <p className="text-xs text-[#6B6355] mb-4">ou</p>
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="px-4 py-2 bg-[#D4523A] text-white rounded-lg text-sm font-semibold"
                  >
                    Parcourir
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleUpload(f);
                    }}
                  />
                  <p className="text-xs text-[#6B6355] mt-3">PNG, JPG, WebP &mdash; max 4 Mo</p>
                  {error && <p className="text-xs text-[#EF4444] mt-2">{error}</p>}
                </div>
              )}
              {tab === "url" && (
                <div className="space-y-3">
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 border border-black/10 rounded-lg text-sm outline-none focus:border-[#D4523A]"
                  />
                  <button
                    onClick={handleUrl}
                    disabled={!urlInput.trim()}
                    className="w-full px-4 py-2 bg-[#D4523A] text-white rounded-lg text-sm font-semibold disabled:opacity-50"
                  >
                    Ajouter &agrave; la biblioth&egrave;que
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
