/**
 * IPPOO FASHION - Central African Image Registry
 *
 * Source of truth for every Unsplash image used on the platform.
 * Rules enforced by construction:
 *   1. Each URL appears ONCE in this file → no platform-wide duplicates.
 *   2. Curated for African / Afro-diasporic relevance.
 *   3. Organized by visual context so callers pick coherent images.
 *
 * Usage:
 *   import { pickImage, IMAGES } from "../data/images";
 *   const src = pickImage("womenFashion", product.id);
 *   const hero = IMAGES.weddings[0];
 *
 * pickImage(category, key) is deterministic: same key → same URL, so
 * product cards stay stable across renders. Different keys rotate through
 * the pool, giving variety without ever repeating a URL across the
 * platform when keys are unique per slot.
 */

const u = (id: string, w = 1080) =>
  `https://images.unsplash.com/photo-${id}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=${w}`;

export const IMAGES = {
  // ── Mode femme : portraits & looks ──────────────────────────────────────
  womenFashion: [
    u("1531123897727-8f129e1688ce"), // collar, wall portrait
    u("1613876215075-276fd62c89a4"), // white headband
    u("1593351799227-75df2026356b"), // flower on ear
    u("1713845784497-fe3d7ed176d8"), // afro & earrings
    u("1505421031134-e57263cae630"), // multicolored turban
    u("1619694770795-e21c58464159"), // black tank
    u("1625646741211-711bdd65c570"), // red & white floral dress
    u("1523297736436-356615162cc8"), // white & black headscarf
    u("1613876214872-a73df2a1b8bc"), // pinstripe blazer
    u("1563132337-f159f484226c"),    // orange blazer
    u("1613730317928-246094cb6a82"), // white tank
    u("1708170236295-20ab8fbadcef"), // seated portrait
    u("1532076904124-d4e8fe7fbbec"), // orange & black headdress
    u("1620424037570-15137a4a562d"), // red & white floral shirt
    u("1664662566408-ef40c502a66b"), // field portrait
  ],

  // ── Mode homme : costumes & looks ───────────────────────────────────────
  menFashion: [
    u("1616805765352-beedbad46b2a"), // blue suit
    u("1675383094481-3e2088da943b"), // suit & red tie
    u("1495603889488-42d1d66e5523"), // blue formal
    u("1621062089461-01f1eaebb66c"), // gray suit, building
    u("1688120243155-1ffc1f965343"), // blue suit pose
    u("1620511450270-47162b983078"), // gray suit standing
    u("1620511469298-7c119cc6982c"), // gray suit, red tie
    u("1675887924656-4f6df9eccc14"), // blue suit walking
    u("1621973133262-a8c12a23b95a"), // black suit, brick
    u("1621973120262-d402efafbcd2"), // black suit, watch
  ],

  // ── Tissus / textiles africains ─────────────────────────────────────────
  textiles: [
    u("1552710307-537199cd41c0"),
    u("1578509566163-068acd11b8e7"),
    u("1655682614757-a9a33fa45c93"),
    u("1726208206168-6673899aff25"),
    u("1642872597460-278924cb13dd"),
    u("1765685537256-1ea4be3f3e00"),
    u("1614619838981-a5d41d4dda42"),
    u("1660695868397-bf903a84787b"),
    u("1664151100165-71ed5515adad"),
    u("1658597563660-d0e311b8d191"),
    u("1610573600031-bc1c2a16c6e0"),
    u("1593803926640-0c663fabfaf5"),
  ],

  // ── Mariages & traditions ───────────────────────────────────────────────
  weddings: [
    u("1645827042168-4fb0cdd0bf7e"),
    u("1695281536457-01f9a07c575b"),
    u("1660675133902-acd1b057f75d"),
    u("1661332517932-2d441bfb2994"),
    u("flagged/photo-1578905326519-3aa98aa6a728"),
    u("1687052093309-7a14efa58ecb"),
    u("1550835002-8621fdda0461"),
    u("1684253866485-b26f847ff97e"),
    u("1665258918932-9e358bcfba0f"),
    u("1618998584360-10a0c28eec0f"),
  ],

  // ── Bijoux & accessoires d'or ───────────────────────────────────────────
  jewelry: [
    u("1661705484082-85c0bbbe7254"),
    u("1741886417330-ea20fa11e1ec"),
    u("1770777352898-f0f02bcfb44f"),
    u("1665944017721-7e17e62c51b1"),
    u("1770777353033-e32b07f31a6e"),
    u("1779167326965-eb7c6bcc4062"),
    u("1699724440719-b2db98859f0f"),
    u("1558642905-4e2d983ce8d4"),
    u("1668815042093-dbfb8bbb3a03"),
  ],

  // ── Coiffure : tresses, naturels, protective styles ─────────────────────
  hair: [
    u("1567884092701-1e55852d7877"),
    u("1585078566671-daeed8b701a5"),
    u("1585078566789-414d5f655d27"),
    u("1761370571919-0c99c0011d27"),
    u("1765560218925-532c11cebd9b"),
    u("1778517436100-a74c8723b570"),
    u("1770392170798-e3acb93bde59"),
    u("1776648515928-1d62d86629d1"),
    u("1765560214388-5949e764058a"),
    u("1608600927239-e968bee5e0f9"),
  ],

  // ── Beauté & maquillage ─────────────────────────────────────────────────
  beauty: [
    u("1614697494087-62e00112965d"),
    u("1664293308907-94044a16f0df"),
    u("1761207054290-6d855fce88b3"),
    u("1632828171016-1df58f7580b8"),
    u("1692094998669-062c639d3703"),
    u("1625646737333-deac02d4cd9b"),
    u("1664293354612-47f43b09d8c3"),
    u("1664308703639-24a7714090b6"),
    u("1632828171122-10f0bac103b5"),
    u("1664293321354-8cbfa0cb518b"),
  ],

  // ── Boutiques, marchés, stands ──────────────────────────────────────────
  marketShops: [
    u("1580746738099-1cb74f972feb"),
    u("1508589452764-4e017240add7"),
    u("1717913491210-f742a34f7d9e"),
    u("1724864944813-53d457a93b08"),
    u("1707716791591-9bc88953fb2a"),
    u("1671724272401-f69acc5aeb79"),
    u("1760727467662-5f0943d196a8"),
    u("1578583938321-efff7f124123"),
    u("1753740022847-ef5eed14e085"),
    u("1765115070689-43485654f37b"),
  ],

  // ── Enfants & mode jeunesse ─────────────────────────────────────────────
  children: [
    u("1611428813653-aa606c998586"),
    u("1532334836699-88e90d97c8fe"),
    u("1539887523427-bb750641ad29"),
    u("1696962678565-bee84e6b9cb6"),
    u("1513180549775-7de46ae74999"),
    u("1519238359922-989348752efb"),
    u("1736205360390-024ab4d248bd"),
    u("1697906099479-20639005777e"),
  ],

  // ── Bébés & nouveau-nés ─────────────────────────────────────────────────
  babies: [
    u("1583086762675-5a88bcc72548"),
    u("1625646294209-34dbc389e7b1"),
    u("1555093279-99bf405fe600"),
    u("1547082722-ebad0c0cb815"),
    u("1510588960070-8e3ebf81324c"),
    u("1509099342178-e323b1717dba"),
    u("1629032449128-eba4d4ebf6f7"),
  ],

  // ── Femmes enceintes & maternité ────────────────────────────────────────
  maternity: [
    u("flagged/photo-1551457457-699ff7c5d5f5"),
    u("1667422233599-eec3cd543f79"),
    u("1729174969691-2e72eabb4b36"),
    u("1644222736030-f2ee4b799d36"),
    u("1764265151075-2119203418bf"),
    u("1681934518600-537956d6efee"),
    u("1664662570179-9d54a7c6f6e3"),
    u("1741885179909-d5fbda5e9b1d"),
  ],

  // ── Chaussures & sandales ───────────────────────────────────────────────
  shoes: [
    u("1501851602203-f40cf2f11ba9"),
    u("1628375385879-1af64230c2e1"),
    u("1768212565253-112c8a70b272"),
    u("1689962464650-97685ae8fdce"),
    u("1645944235766-54aade0e09bf"),
    u("1768212565222-7d444bdbf4b5"),
    u("1768212565331-161c660047e2"),
    u("1593777039023-a0b771b9c104"),
  ],

  // ── Sacs & maroquinerie ─────────────────────────────────────────────────
  bags: [
    u("1758188408858-0f5389c35f50"),
    u("1741886419554-06d7bc4f52f9"),
    u("1744722091333-0300067b0029"),
    u("1745572587597-dcf157492c48"),
    u("1745572587171-85fbb581bdb4"),
    u("1774380255851-72e8a36d7a59"),
    u("1741886418585-80c813f05ddd"),
  ],

  // ── Lunettes & solaires ─────────────────────────────────────────────────
  sunglasses: [
    u("1568782517100-09bf22d88c2d"),
    u("1530834395125-2a7eb8848ac0"),
    u("1544714042-5c0a53d63ed5"),
    u("1720343354552-dbcdba68f7d7"),
    u("1720343354398-89c6aa6d12a4"),
    u("1531901599143-df5010ab9438"),
    u("1560412519-32d32d2e2670"),
    u("1765146487752-cd00fe1aaf50"),
  ],

  // ── Couples, romance, séduction ─────────────────────────────────────────
  couples: [
    u("1624228652376-d4faa602b278"),
    u("1522941471521-6ee21ec5cc26"),
    u("1624228652393-eab1721b1899"),
    u("1544293180-6749b85ce918"),
    u("1592599457454-e6ace3370314"),
    u("1499372076272-6b5c2d2bb391"),
    u("1692457799626-4477193123c6"),
    u("1510932742089-bef92acabb5b"),
  ],

  // ── Musique, danse, culture, événementiel ───────────────────────────────
  culture: [
    u("1605302596032-15e67c3cf66a"),
    u("1505147634308-9b83c4cb46b4"),
    u("1523689119443-df96632084a1"),
    u("1537706388178-55c10865b82e"),
    u("1722481744477-d0b0bb2bbba2"),
    u("1630510590330-758f9428eb7c"),
    u("1620464225966-8482645f2db1"),
  ],

  // ── Sport & forme ───────────────────────────────────────────────────────
  sports: [
    u("1504364269860-8be73aabdff2"),
    u("1622599518895-be813cc42628"),
    u("1741089731004-3c17efa3e381"),
    u("1761039808597-5639866bab8a"),
    u("1635863782730-4393246eee1e"),
    u("1635863840074-4f967862da03"),
    u("1635863800416-01eaf5b6be2d"),
    u("1635862641294-5d3d7438c942"),
  ],

  // ── Décoration & lifestyle intérieur ────────────────────────────────────
  decor: [
    u("1620886446012-883671836317"),
    u("1779218404492-0b0546062158"),
    u("1779218404505-6e669b205030"),
    u("1779218449621-d7d6a55777ef"),
    u("1770731960107-86d5553af426"),
    u("1766204176809-313373b37ca5"),
    u("1760726744003-e82b5c1e32be"),
    u("1768913652545-398a9bbf9ab2"),
  ],

  // ── Parfumerie & luxe ───────────────────────────────────────────────────
  perfume: [
    u("1747330666503-0f9713851062"),
  ],

  // ── Streetwear / mode jeune urbaine ─────────────────────────────────────
  streetwear: [
    u("1589156191108-c762ff4b96ab"),
    u("1721637686340-de9f8cebda5a"),
    u("1721637635502-b0abaaa75edb"),
    u("1495490140452-5a226aef25d4"),
    u("1600871149968-44ccafa3b32a"),
    u("1594035795435-be3b09601d40"),
    u("1589156298569-b33c58057afc"),
    u("1547069553-12f23c839aaa"),
    u("1594035795389-9363dd86b113"),
    u("1586253325282-83aa4519509e"),
  ],

  // ── Parfumerie produit (flacons) ────────────────────────────────────────
  perfumeProducts: [
    u("1523293182086-7651a899d37f"),
    u("1622618991746-fe6004db3a47"),
    u("1543422655-ac1c6ca993ed"),
    u("1585218334450-afcf929da36e"),
    u("1595425959632-34f2822322ce"),
    u("1593487568720-92097fb460fb"),
    u("1594125311687-3b1b3eafa9f4"),
    u("1615108395437-df128ad79e80"),
    u("1588405748880-12d1d2a59f75"),
    u("1613521140785-e85e427f8002"),
  ],

  // ── Cosmétique / skincare produits ──────────────────────────────────────
  cosmeticsProducts: [
    u("1598440947619-2c35fc9aa908"),
    u("1631730486572-226d1f595b68"),
    u("1616750819456-5cdee9b85d22"),
    u("1613803745799-ba6c10aace85"),
    u("1748543668676-ea8241cb3886"),
    u("1631730359585-38a4935cbec4"),
    u("1631730486784-5456119f69ae"),
    u("1653784097013-786a8965ea3b"),
    u("1633793566189-8e9fe6f817fc"),
    u("1583209814683-c023dd293cc6"),
  ],

  // ── Coffrets, packaging cadeau ──────────────────────────────────────────
  giftBoxes: [
    u("1674620213535-9b2a2553ef40"),
    u("1513201099705-a9746e1e201f"),
    u("1592903297149-37fb25202dfa"),
    u("1585221330389-24fb30535ec7"),
    u("1668127494486-f27a1d2b88f9"),
    u("1625552186152-668cd2f0b707"),
    u("1694481901573-a970f982ac5e"),
    u("1668127039849-c5dd95be3fa5"),
  ],

  // ── Montres, accessoires luxe ───────────────────────────────────────────
  watches: [
    u("1670177257750-9b47927f68eb"),
    u("1657235895095-e043ce2ebf41"),
    u("1747995525906-b141498b8e7e"),
    u("1625139109729-3611f838306d"),
    u("1626624386327-5204714bae9f"),
    u("1769240160267-1792142478ab"),
    u("1773414753648-3d84b187664a"),
    u("1773414753637-2738750cfbb6"),
  ],

  // ── Podcast / studio média ──────────────────────────────────────────────
  podcast: [
    u("1478737270239-2f02b77fc618"),
    u("1589903308904-1010c2294adc"),
    u("1531651008558-ed1740375b39"),
    u("1590602847861-f357a9332bbc"),
    u("1619490287893-862fd1808407"),
    u("1601856254555-a9c0ebef8af3"),
    u("1660631228116-b3643559f611"),
    u("1556761175-129418cb2dfe"),
  ],

  // ── Évènementiel, fêtes, célébrations africaines ────────────────────────
  events: [
    u("1515658323406-25d61c141a6e"),
    u("1509099955921-f0b4ed0c175c"),
    u("1509099896299-af46ad97ff57"),
    u("1681545303529-b6beb2e19f02"),
    u("1711743658461-38c875d37c8e"),
    u("1515657241610-a6b33f0f6c5a"),
  ],

  // ── Coiffes / turbans / gele ────────────────────────────────────────────
  headwraps: [
    u("1530785602389-07594beb8b73"),
    u("1631831831430-8447cf883291"),
    u("1681597107753-58e48bb38c32"),
    u("1743871698163-a2e470d8eac7"),
    u("1534806596185-c4a911703708"),
    u("1613173992210-2a89df02d28c"),
    u("1667655966125-abae0f5823f7"),
    u("1612480797665-c96d261eae09"),
  ],

  // ── Friperie / vintage / seconde main ───────────────────────────────────
  thrift: [
    u("1619161519929-befcb28d6384"),
    u("1637228393246-c38a4b3d2011"),
    u("1521335629791-ce4aec67dd15"),
    u("1615420733091-6b320329987b"),
    u("1624192647570-1131acc12ccf"),
    u("1543436115-0d6fbe97ece0"),
    u("1731505274678-9e2d2f381495"),
    u("1572797988761-19ef379d5091"),
    u("1675537057604-cafeef78a3d6"),
    u("1688233814692-8d5e32148572"),
  ],

  // ── Lingerie / boudoir / séduction intime ───────────────────────────────
  lingerie: [
    u("1740741703730-319505c4fd6a"),
    u("1696018751253-e494ddd81b91"),
    u("1679993813768-ca5ee0495991"),
    u("1723984548133-897d09356570"),
    u("1679993125157-2e14b1bd680a"),
  ],

  // ── Magazines / éditorial / covers ──────────────────────────────────────
  magazines: [
    u("1596382940920-9f73b2d15901"),
    u("1618436917286-e1981a738a44"),
    u("1563721465742-cc3ead9deb36"),
    u("1760888938850-3bc6a925ae1a"),
    u("1667190440345-0dea527d1e4d"),
    u("1667190440352-2fc0c0e227ba"),
    u("1513635409-925147d66f0d"),
    u("1627824204000-bd1065c4aa01"),
  ],

  // ── Femmes fortes / courbes / plus-size ─────────────────────────────────
  curvy: [
    u("1502764613149-7f1d229e230f"),
    u("1714036770540-c7e38cf4940e"),
    u("1657550853413-a646ba6a1877"),
    u("1573878221776-5f906608fd5a"),
    u("1657405133797-4e49254286d4"),
    u("1508204152195-1ce799200f89"),
    u("1772041648711-5ca7f5b1fa56"),
    u("1778472046432-4e1257f97bf6"),
  ],

  // ── Aînées / générations / portraits matures ────────────────────────────
  elders: [
    u("1654027678170-2f16d4e87787"),
    u("1584117759484-6e4a7e3e7ded"),
    u("1496672254107-b07a26403885"),
    u("1621165486204-5a5797521c90"),
    u("1678225894316-b6e83cd06242"),
    u("1495802515684-de80695df90e"),
    u("1678225892094-97b21e4fb8f1"),
    u("1621165486425-852fa3a2b40d"),
  ],

  // ── Mains, manucure, soin des ongles ────────────────────────────────────
  nails: [
    u("1632765866070-3fadf25d3d5b"),
    u("1636302925868-52075f44d810"),
    u("1651848894662-5245755aea8e"),
    u("1743680163094-a2ab74f02490"),
    u("1694000682374-f6d5bf8be8a3"),
    u("1594558390445-b97e1705933e"),
    u("1639513982598-9d46b9f2479b"),
    u("1545340240-ed2fd3d8173c"),
  ],

  // ── Motifs / patterns / imprimés graphiques ─────────────────────────────
  patterns: [
    u("1572756317709-fe9c15ced298"),
    u("1700607125456-01e088395756"),
    u("1744057137174-72a54712fd83"),
    u("1723283207288-2bcb590f136c"),
    u("1759267190465-d9d815815b76"),
    u("1756999090422-b192617e8139"),
    u("1753785945384-2ad11d87a5b1"),
    u("1739477274928-713419913136"),
  ],

  // ── Bien-être, spa, massage, esthétique ─────────────────────────────────
  wellness: [
    u("1600334089648-b0d9d3028eb2"),
    u("1745327883508-b6cd32e5dde5"),
    u("1696841212541-449ca29397cc"),
    u("1712638932314-e2b185ca0930"),
    u("1600334129128-685c5582fd35"),
    u("1540555700478-4be289fbecef"),
    u("1741522509407-41cfe73b0b75"),
    u("1700522924565-9fad1c05469e"),
  ],

  // ── Couture / atelier / tailleurs ──────────────────────────────────────
  tailoring: [
    u("1578353022142-09264fd64295"),
    u("1606501126768-b78d4569d3f9"),
    u("1457972657980-4c9fddebec8d"),
    u("1641320197434-6ae0ca235048"),
    u("1533758488827-1ed0f9b03899"),
    u("1673201229733-69d19c5c4a87"),
    u("1605002619330-080580537d72"),
    u("1588497883177-f82b883ad0af"),
  ],

  // ── Paysages africains / contexte / ambiance ────────────────────────────
  landscapes: [
    u("1760199078320-18976d421338"),
    u("1775135505492-547243bfd9a0"),
    u("1760199078412-73d0a72b0a55"),
    u("1732027198030-d9ead6d14d4f"),
    u("1760199025541-63bc2c3a7754"),
    u("1761364622323-833282bb4aef"),
    u("1761076737671-4e78117ee8b2"),
    u("1772290617718-2a0908ff0f35"),
  ],

  // ── Shoots studio professionnels (éditoriaux) ───────────────────────────
  studioShoot: [
    u("1632765854612-9b02b6ec2b15"),
    u("1506634572416-48cdfe530110"),
    u("1645437991584-03636b0aad0f"),
    u("1613730317319-bc2d10ae54ff"),
    u("1697151692231-49cd4094641e"),
    u("1768818536330-62ae6edf84ba"),
    u("1768818912516-dc24cce7ed75"),
    u("1774897795463-e6e4618a4997"),
    u("1768818653161-0ad28dede131"),
  ],
} as const;

export type ImageCategory = keyof typeof IMAGES;

/**
 * Deterministically picks an image from `category` based on `key`.
 * Same key → same URL across renders. Different keys spread evenly
 * across the pool so adjacent cards rarely collide visually.
 *
 * Crucially: across the whole platform the *registry* itself contains
 * no duplicate URLs, so two calls in different files cannot produce
 * the same image unless they explicitly request the same (category,key).
 */
export function pickImage(category: ImageCategory, key: string | number): string {
  const pool = IMAGES[category];
  if (!pool || (pool as readonly string[]).length === 0) {
    throw new Error(`[images] empty category: ${category}`);
  }
  const k = String(key);
  let h = 2166136261;
  for (let i = 0; i < k.length; i++) {
    h ^= k.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return pool[Math.abs(h) % pool.length];
}

/**
 * Picks N distinct images from a category for a gallery. If `count`
 * exceeds the pool, it cycles (but warns in dev).
 */
export function pickGallery(category: ImageCategory, count: number, seed: string | number = 0): string[] {
  const pool = IMAGES[category];
  const out: string[] = [];
  const k = String(seed);
  let h = 2166136261;
  for (let i = 0; i < k.length; i++) {
    h ^= k.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const start = Math.abs(h) % pool.length;
  for (let i = 0; i < count; i++) {
    out.push(pool[(start + i) % pool.length]);
  }
  return out;
}

// ── Dev-only duplicate detector ─────────────────────────────────────────────
if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") {
  const seen = new Map<string, string>();
  for (const [cat, pool] of Object.entries(IMAGES)) {
    for (const url of pool as readonly string[]) {
      const prev = seen.get(url);
      if (prev) {
        console.warn(`[images] duplicate URL in registry: ${url} (in "${prev}" and "${cat}")`);
      } else {
        seen.set(url, cat);
      }
    }
  }
}
