import React from "react";
import { Upload, Trash2, Link2, Search, Copy, Check } from "lucide-react";
import { useMediaLibrary } from "../../cms/MediaLibraryContext";

export function AdminMediaLibrary() {
  const { assets, addUpload, addUrl, remove, rename, clear } = useMediaLibrary();
  const [search, setSearch] = React.useState("");
  const [urlInput, setUrlInput] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState<string | null>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const filtered = assets.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()));

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    setError(null);
    for (const f of Array.from(files)) {
      try {
        await addUpload(f);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erreur");
      }
    }
  };

  const handleCopy = (url: string) => {
    void navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-[#1A1A1A] m-0">M&eacute;dias</h1>
          <p className="text-[#6B6355] m-0 text-sm">{assets.length} fichier(s) dans la biblioth&egrave;que</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => fileRef.current?.click()}
            className="px-4 py-2 bg-[#D4523A] text-white rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-[#B8451F]"
          >
            <Upload size={16} /> Uploader
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => void handleFiles(e.target.files)}
          />
          <button
            onClick={() => {
              if (window.confirm("Supprimer tous les m&eacute;dias ?")) clear();
            }}
            className="px-4 py-2 bg-white border border-[#EF4444] text-[#EF4444] rounded-lg text-sm font-semibold hover:bg-[#FEE2E2]"
          >
            Vider
          </button>
        </div>
      </div>

      <div className="bg-white border border-black/8 rounded-lg p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Link2 size={16} className="text-[#6B6355]" />
          <input
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Coller une URL d'image (Unsplash, etc.)"
            className="flex-1 px-3 py-2 border border-black/10 rounded-lg text-sm outline-none focus:border-[#D4523A]"
          />
          <button
            onClick={() => {
              if (urlInput.trim()) {
                addUrl(urlInput.trim());
                setUrlInput("");
              }
            }}
            className="px-3 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-semibold"
          >
            Ajouter
          </button>
        </div>
        {error && <p className="text-xs text-[#EF4444] m-0">{error}</p>}
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par nom..."
          className="w-full pl-10 pr-4 py-2 bg-white border border-black/8 rounded-lg text-sm outline-none focus:border-[#D4523A]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-black/8 rounded-lg p-12 text-center">
          <Upload size={32} className="mx-auto text-[#6B6355] mb-3" />
          <p className="text-sm text-[#6B6355] m-0">Aucun m&eacute;dia. Uploadez ou ajoutez une URL.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((a) => (
            <div key={a.id} className="bg-white border border-black/8 rounded-lg overflow-hidden">
              <div className="aspect-square bg-[#F8F9FA]">
                <img src={a.url} alt={a.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-3 space-y-2">
                <input
                  value={a.name}
                  onChange={(e) => rename(a.id, e.target.value)}
                  className="w-full text-xs font-semibold text-[#1A1A1A] border-0 outline-none bg-transparent truncate"
                />
                <div className="flex items-center justify-between text-xs text-[#6B6355]">
                  <span className="uppercase tracking-wider">{a.source}</span>
                  {a.size && <span>{Math.round(a.size / 1024)} Ko</span>}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleCopy(a.url)}
                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-[#F8F9FA] hover:bg-black/5 rounded text-xs"
                    title="Copier l'URL"
                  >
                    {copied === a.url ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied === a.url ? "Copi&eacute;" : "Copier"}</span>
                  </button>
                  <button
                    onClick={() => remove(a.id)}
                    className="px-2 py-1.5 bg-[#FEE2E2] text-[#EF4444] hover:bg-[#FECACA] rounded text-xs"
                    title="Supprimer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
