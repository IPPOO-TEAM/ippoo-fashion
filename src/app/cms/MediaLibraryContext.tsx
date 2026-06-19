import React from "react";
import type { MediaAsset } from "./types";

const STORAGE_KEY = "ippoo:medialib:v1";
const MAX_BYTES = 4 * 1024 * 1024;

type Ctx = {
  assets: MediaAsset[];
  addUrl: (url: string, name?: string, tags?: string[]) => MediaAsset;
  addUpload: (file: File, tags?: string[]) => Promise<MediaAsset>;
  remove: (id: string) => void;
  rename: (id: string, name: string) => void;
  setTags: (id: string, tags: string[]) => void;
  clear: () => void;
};

const MediaContext = React.createContext<Ctx | null>(null);

function load(): MediaAsset[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]") as MediaAsset[];
  } catch {
    return [];
  }
}

function save(assets: MediaAsset[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
  } catch {
    /* ignore quota */
  }
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

function uid(): string {
  return `m_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function MediaLibraryProvider({ children }: { children: React.ReactNode }) {
  const [assets, setAssets] = React.useState<MediaAsset[]>(() => load());

  React.useEffect(() => save(assets), [assets]);

  const addUrl = React.useCallback((url: string, name?: string, tags?: string[]): MediaAsset => {
    const asset: MediaAsset = {
      id: uid(),
      name: name || url.split("/").pop() || "image",
      url,
      source: url.includes("unsplash.com") ? "unsplash" : "url",
      createdAt: Date.now(),
      tags,
    };
    setAssets((p) => [asset, ...p]);
    return asset;
  }, []);

  const addUpload = React.useCallback(async (file: File, tags?: string[]): Promise<MediaAsset> => {
    if (file.size > MAX_BYTES) {
      throw new Error(`Fichier trop volumineux (max ${Math.round(MAX_BYTES / 1024 / 1024)} Mo)`);
    }
    const dataUrl = await fileToDataUrl(file);
    const asset: MediaAsset = {
      id: uid(),
      name: file.name,
      url: dataUrl,
      source: "upload",
      size: file.size,
      type: file.type,
      createdAt: Date.now(),
      tags,
    };
    setAssets((p) => [asset, ...p]);
    return asset;
  }, []);

  const remove = React.useCallback((id: string) => setAssets((p) => p.filter((a) => a.id !== id)), []);
  const rename = React.useCallback((id: string, name: string) => {
    setAssets((p) => p.map((a) => (a.id === id ? { ...a, name } : a)));
  }, []);
  const setTags = React.useCallback((id: string, tags: string[]) => {
    setAssets((p) => p.map((a) => (a.id === id ? { ...a, tags } : a)));
  }, []);
  const clear = React.useCallback(() => setAssets([]), []);

  const value = React.useMemo<Ctx>(
    () => ({ assets, addUrl, addUpload, remove, rename, setTags, clear }),
    [assets, addUrl, addUpload, remove, rename, setTags, clear]
  );

  return <MediaContext.Provider value={value}>{children}</MediaContext.Provider>;
}

export function useMediaLibrary(): Ctx {
  const ctx = React.useContext(MediaContext);
  if (!ctx) throw new Error("useMediaLibrary must be used within MediaLibraryProvider");
  return ctx;
}
