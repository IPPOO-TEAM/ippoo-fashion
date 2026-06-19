/**
 * Centralized African image utility.
 *
 * Provides curated pools of African-themed Unsplash images organized by category.
 * Use `getAfricanImage(category, seed)` to retrieve a deterministic image:
 * same (category, seed) → same image; different seeds within a category spread
 * across the pool to minimize duplication.
 *
 * Usage:
 *   import { getAfricanImage } from "../utils/africanImages";
 *   <img src={getAfricanImage("fashion", "home-hero")} />
 */

export type ImageCategory =
  | "fashion"
  | "beauty"
  | "jewelry"
  | "hair"
  | "accessories"
  | "shoes"
  | "bags"
  | "sport"
  | "traditional"
  | "portrait"
  | "textile"
  | "lifestyle"
  | "maternity"
  | "luxury"
  | "wedding"
  | "makeup"
  | "perfume"
  | "men"
  | "children"
  | "dance"
  | "decor"
  | "watch"
  | "skincare"
  | "wellness"
  | "couple"
  | "family"
  | "ankara"
  | "headwrap"
  | "runway";

const url = (id: string, w = 1080) =>
  `https://images.unsplash.com/${id}?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=75&w=${w}`;

export function buildUnsplashSrcSet(src: string): string {
  // Generates a srcset using widths 400/800/1200/1600 for any Unsplash URL.
  if (!src.includes("images.unsplash.com")) return "";
  try {
    const u = new URL(src);
    return [400, 800, 1200, 1600]
      .map((w) => {
        u.searchParams.set("w", String(w));
        return `${u.toString()} ${w}w`;
      })
      .join(", ");
  } catch {
    return "";
  }
}

const POOLS: Record<ImageCategory, string[]> = {
  fashion: [
    "photo-1617922001439-4a2e6562f328", "photo-1591369822096-fad4436d9a4d",
    "photo-1617127365659-c47fa864d8bc", "photo-1583863788434-e58a36330cf0",
    "photo-1610652492500-ded49ceeb378", "photo-1529139574466-a303027c1d8b",
    "photo-1624623278313-a930126a11c3", "photo-1604762512326-751e36c988f4",
    "photo-1518199266791-5375a83190b7", "photo-1620799140408-edc6dcb6d633",
    "photo-1575428652377-a2d80b2a4cf7", "photo-1594633313593-bab3825d0caf",
    "photo-1591258370814-01609b341790", "photo-1509631179647-0177331693ae",
    "photo-1612722432474-b971cdcea546", "photo-1591561954557-26941169b49e",
    "photo-1763256293604-326f823c3bb7", "photo-1759772238511-61d666754843",
  ].map((id) => url(id)),

  beauty: [
    "photo-1522335789203-aabd1fc54bc9", "photo-1560066984-138dadb4c035",
    "photo-1614930372822-e21fe5daeecb", "photo-1650702968824-ba576ef696ab",
    "photo-1639531167411-2fbab09f57f6", "photo-1611759022627-2d748a06b06a",
    "photo-1616683693504-3ea7e9ad6fec", "photo-1657653994063-f7b9d4d3ff64",
    "photo-1620916566398-39f1143ab7be",
  ].map((id) => url(id)),

  jewelry: [
    "photo-1611591437281-460bfbe1220a", "photo-1599643478518-a784e5dc4c8f",
    "photo-1535632066927-ab7c9ab60908", "photo-1673710672680-944563ff9cce",
    "photo-1603561591411-07134e71a2a9", "photo-1602173574767-37ac01994b2a",
    "photo-1605100804763-247f67b3557e",
  ].map((id) => url(id)),

  hair: [
    "photo-1635863778621-0f114892cf97", "photo-1569016505300-cef63752bebc",
    "photo-1713845784494-33f5d1f96d25", "photo-1579748506997-0fd0a0f5ab6a",
    "photo-1605980776566-0486c3ac7617", "photo-1614283233556-f35b0c801ef1",
  ].map((id) => url(id)),

  accessories: [
    "photo-1591348122449-02525d70379b", "photo-1584917865442-de89df76afd3",
    "photo-1606522754091-a3bbf9ad4cb3", "photo-1594223274512-ad4803739b7c",
  ].map((id) => url(id)),

  shoes: [
    "photo-1655002812700-28f204cfa990", "photo-1673377441728-23e984e70521",
    "photo-1543163521-1bf539c55dd2", "photo-1549298916-b41d501d3772",
    "photo-1595950653106-6c9ebd614d3a",
  ].map((id) => url(id)),

  bags: [
    "photo-1548036328-c9fa89d128fa", "photo-1760624294582-5341f33f9fa4",
    "photo-1591650007430-d0c0e8c6ce0a", "photo-1547949003-9792a18a2601",
  ].map((id) => url(id)),

  sport: [
    "photo-1534585303565-6d632b1e13d7", "photo-1628970929344-2159ea6eb124",
    "photo-1765226343530-e61c653a79ea", "photo-1767954928736-8f2bb8c99b1e",
    "photo-1595909315417-2edd382a56dc", "photo-1760508737418-a7add7ee3871",
  ].map((id) => url(id)),

  traditional: [
    "photo-1701974833100-2c31f9b18d2c", "photo-1588538861226-e39cd50040ac",
    "photo-1652355008626-22da23215341", "photo-1700912679829-bd525d1724a8",
    "photo-1760681556225-35f9e030b6cf",
  ].map((id) => url(id)),

  portrait: [
    "photo-1574442624044-945f29ccb2a2", "photo-1770777352873-d7eac408af7e",
    "photo-1616091216791-a5360b5fc78a", "photo-1712196053033-d35490ace1f4",
    "photo-1625761595359-fc2fad031dc2", "photo-1623722583569-1dc4829d48c8",
  ].map((id) => url(id)),

  textile: [
    "photo-1629160477511-e5e730a661ee", "photo-1660733101161-a3bc6e134f48",
    "photo-1628690570318-ddc91a82d56f", "photo-1709809081557-78f803ce93a0",
    "photo-1630961680574-158007a1fb73",
  ].map((id) => url(id)),

  lifestyle: [
    "photo-1678225892688-1cfde81c98c0", "photo-1769717476866-ab09a05c45ee",
    "photo-1663044023988-a14d8e8b7d3a", "photo-1761864293840-cf73a186bff8",
    "photo-1764265149077-b9b0dde8970b", "photo-1640367148731-c8b8d7ee3eee",
  ].map((id) => url(id)),

  maternity: [
    "photo-1771646790447-7cb2c81fb52e", "photo-1764265151075-7f4e3eb2b3e1",
    "photo-1667821350151-13fa9e4f3b91", "photo-1661256545534-7d1d28abcefe",
    "photo-1672487074224-fc4ca7bfba9a", "photo-1658239827693-1e7b86d3c1f7",
  ].map((id) => url(id)),

  luxury: [
    "photo-1712196053033-d35490ace1f4", "photo-1760893107459-083fc58dee41",
    "photo-1755514838747-adfd34197d39", "photo-1637997840847-5e385c00a1a4",
  ].map((id) => url(id)),

  wedding: [
    "photo-1519741497674-611481863552", "photo-1606216794074-735e91aa2c92",
    "photo-1583939003579-730e3918a45a", "photo-1604017011826-d3b4c23f8914",
  ].map((id) => url(id)),

  makeup: [
    "photo-1664117977916-4d51bc6b5a4b", "photo-1558748066-ac064bc32e3f",
    "photo-1586359526010-3b87482012ef", "photo-1596704017254-9b121068fb31",
    "photo-1571781926291-c477ebfd024b",
  ].map((id) => url(id)),

  perfume: [
    "photo-1663274424477-57f1e62ecc12", "photo-1541643600914-78b084683601",
    "photo-1547887537-6158d64c35b3", "photo-1592945403244-b3fbafd7f539",
  ].map((id) => url(id)),

  men: [
    "photo-1615656850442-e6fa34e3cf8d", "photo-1624670319970-37aa780d4874",
    "photo-1625987980137-b0c32307e9bb", "photo-1695917647199-2564d52b3b73",
    "photo-1599566150163-29194dcaad36",
  ].map((id) => url(id)),

  children: [
    "photo-1607582544637-5c1ed8a7e1ae", "photo-1503454537195-1dcabb73ffb9",
    "photo-1519340241574-2cec6aef0c01", "photo-1505679593a83-8d40b2c2da9c",
  ].map((id) => url(id)),

  dance: [
    "photo-1733324961705-97bd6cd7f4ba", "photo-1588538861226-e39cd50040ac",
    "photo-1772965243005-b64da960038c", "photo-1772714601002-fbb0fea8a911",
  ].map((id) => url(id)),

  decor: [
    "photo-1586023492125-27b2c045efd7", "photo-1556909114-f6e7ad7d3136",
    "photo-1505693416388-ac5ce068fe85", "photo-1567016376408-0226e4d0c1ea",
  ].map((id) => url(id)),

  watch: [
    "photo-1636289026470-cb40ece1ebc3", "photo-1524592094714-0f0654e20314",
    "photo-1523275335684-37898b6baf30", "photo-1542496658-e33a6d0d50f6",
  ].map((id) => url(id)),

  skincare: [
    "photo-1650702968824-ba576ef696ab", "photo-1571781926291-c477ebfd024b",
    "photo-1620916566398-39f1143ab7be", "photo-1556228720-195a672e8a03",
  ].map((id) => url(id)),

  wellness: [
    "photo-1623722583569-1dc4829d48c8", "photo-1640797881028-707994ea430b",
    "photo-1602335504052-9074521c4b28", "photo-1545205597-3d9d02c29597",
  ].map((id) => url(id)),

  couple: [
    "photo-1606216794074-735e91aa2c92", "photo-1519741497674-611481863552",
    "photo-1591348122449-02525d70379b", "photo-1583939003579-730e3918a45a",
  ].map((id) => url(id)),

  family: [
    "photo-1607582544637-5c1ed8a7e1ae", "photo-1503454537195-1dcabb73ffb9",
    "photo-1519340241574-2cec6aef0c01",
  ].map((id) => url(id)),

  ankara: [
    "photo-1591369822096-fad4436d9a4d", "photo-1709809081557-78f803ce93a0",
    "photo-1629160477511-e5e730a661ee", "photo-1660733101161-a3bc6e134f48",
  ].map((id) => url(id)),

  headwrap: [
    "photo-1723922970319-6f92727e13cf", "photo-1620799140408-edc6dcb6d633",
    "photo-1604762512326-751e36c988f4",
  ].map((id) => url(id)),

  runway: [
    "photo-1733324961705-97bd6cd7f4ba", "photo-1760893107459-083fc58dee41",
    "photo-1772965243005-b64da960038c", "photo-1772714601002-fbb0fea8a911",
    "photo-1700912679829-bd525d1724a8",
  ].map((id) => url(id)),
};

function hash(str: string): number {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) ^ str.charCodeAt(i);
  }
  return Math.abs(h);
}

/**
 * Returns a deterministic African-themed image URL for a given category + seed.
 * Same input → same output. Different seeds spread across the pool.
 */
export function getAfricanImage(category: ImageCategory, seed: string): string {
  const pool = POOLS[category];
  if (!pool || pool.length === 0) return POOLS.fashion[0];
  return pool[hash(seed) % pool.length];
}

/**
 * Returns multiple distinct images from a category for a given seed prefix.
 * Useful for galleries where you need N unique images.
 */
export function getAfricanImages(
  category: ImageCategory,
  seed: string,
  count: number
): string[] {
  const pool = POOLS[category];
  if (!pool || pool.length === 0) return [];
  const start = hash(seed) % pool.length;
  return Array.from({ length: count }, (_, i) => pool[(start + i) % pool.length]);
}
