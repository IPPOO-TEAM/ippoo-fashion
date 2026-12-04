/** Couleurs d'accent des rubriques, tirées des teintures et textiles africains. */
export const ACCENT = {
  terracotta: "#D4523A",
  charbon: "#1A1A1A",
  bordeaux: "#9E2B4B",
  indigo: "#2E3F7F",
  ocre: "#E8A830",
  olive: "#6B6520",
  orange: "#F26A1B",
  teal: "#1F6B66",
} as const;

/** Couleur de la PWA dans la barre d'état système (site.webmanifest), reprise par les filets du header. */
export const THEME_COLOR = ACCENT.charbon;

function luminance(hex: string) {
  const h = hex.replace("#", "").slice(0, 6);
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Vrai si la couleur exige un texte sombre. Le seuil laisse le terracotta
 * de la marque en texte blanc, où les deux contrastes sont équivalents.
 */
export function isLightColor(hex: string) {
  return luminance(hex) > 0.22;
}

/** Variante assombrie d'une couleur claire, pour du texte lisible sur fond clair. */
const ON_LIGHT: Record<string, string> = {
  [ACCENT.terracotta]: "#B8432E",
  [ACCENT.ocre]: "#9A6A0E",
  [ACCENT.orange]: "#B84A0C",
};
export function onLight(hex: string) {
  return ON_LIGHT[hex] ?? hex;
}

export { luminance };
