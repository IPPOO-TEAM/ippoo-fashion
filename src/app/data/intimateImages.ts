// Banque d'images intimes/lingerie/séduction (photos 5-15 du 2026-06-26).
// Toutes importées via figma:asset ou chemin relatif selon disponibilité.

import p5 from "../../imports/photo_5_2026-06-26_13-08-27.jpg";
import p6 from "../../imports/photo_6_2026-06-26_13-08-27.jpg";
import p7 from "../../imports/photo_7_2026-06-26_13-08-27.jpg";
import p8 from "../../imports/photo_8_2026-06-26_13-08-27.jpg";
import p9 from "../../imports/photo_9_2026-06-26_13-08-27.jpg";
import p10 from "../../imports/photo_10_2026-06-26_13-08-27.jpg";
import p11 from "../../imports/photo_11_2026-06-26_13-08-27.jpg";
import p12 from "../../imports/photo_12_2026-06-26_13-08-28.jpg";
import p14 from "../../imports/photo_14_2026-06-26_13-08-28.jpg";
import p15 from "../../imports/photo_15_2026-06-26_13-08-28.jpg";

export const INTIMATE_IMAGES: string[] = [p5, p6, p7, p8, p9, p10, p11, p12, p14, p15];

/** Image déterministe à partir d'une clé : même clé -> même image. */
export function intimateImage(key: string): string {
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) | 0;
  const idx = Math.abs(hash) % INTIMATE_IMAGES.length;
  return INTIMATE_IMAGES[idx];
}
