import React from "react";
import { motion, AnimatePresence } from "../utils/motion-shim";
import {
  User, Shirt, Palette, Layers, RotateCcw, ZoomIn, ZoomOut,
  ChevronLeft, ChevronRight, Check, Sparkles, Eye, Heart,
  ShoppingBag, Share2, Ruler, SlidersHorizontal, X, Info,
  ArrowLeftRight, Download, RefreshCw
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

// ─── Data ─────────────────────────────────────────────────────────

type Avatar = {
  id: string;
  name: string;
  morphology: string;
  genre: string;
  image: string;
  height: string;
  size: string;
};

const avatars: Avatar[] = [
  {
    id: "f1",
    name: "Awa",
    morphology: "Svelte",
    genre: "Femme",
    image: "https://images.unsplash.com/photo-1730140183778-b220315011fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB0YWxsJTIwc2xpbSUyMGZhc2hpb24lMjBtb2RlbCUyMHN0YW5kaW5nfGVufDF8fHx8MTc3NDExMTQyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    height: "1m75",
    size: "38",
  },
  {
    id: "f2",
    name: "Fatou",
    morphology: "G&eacute;n&eacute;reuse",
    genre: "Femme",
    image: "https://images.unsplash.com/photo-1731698758848-4ec49f605cb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBmdWxsJTIwYm9keSUyMHN0YW5kaW5nJTIwbmV1dHJhbCUyMHBvc2V8ZW58MXx8fHwxNzc0MTExNDIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    height: "1m68",
    size: "44",
  },
  {
    id: "f3",
    name: "Amina",
    morphology: "Petite",
    genre: "Femme",
    image: "https://images.unsplash.com/photo-1582738509941-360b28c941ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwZXRpdGUlMjBmYXNoaW9uJTIwc3R5bGUlMjBkcmVzc3xlbnwxfHx8fDE3NzQxMTE0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    height: "1m58",
    size: "36",
  },
  {
    id: "m1",
    name: "Moussa",
    morphology: "Athl&eacute;tique",
    genre: "Homme",
    image: "https://images.unsplash.com/photo-1667381533782-3e3cd6842a20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwc3RhbmRpbmclMjBmdWxsJTIwYm9keSUyMGZhc2hpb24lMjBuZXV0cmFsfGVufDF8fHx8MTc3NDExMTQyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    height: "1m82",
    size: "L",
  },
  {
    id: "m2",
    name: "Ibrahima",
    morphology: "Standard",
    genre: "Homme",
    image: "https://images.unsplash.com/photo-1731595758998-675d8ac32e36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFuJTIwdHJhZGl0aW9uYWwlMjBhZ2JhZGElMjByb2JlJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzQxMTE0MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    height: "1m78",
    size: "M",
  },
];

type GarmentCategory = {
  id: string;
  label: string;
  icon: string;
};

const garmentCategories: GarmentCategory[] = [
  { id: "robes", label: "Robes", icon: "\u{1F457}" },
  { id: "tops", label: "Hauts & Blouses", icon: "\u{1F455}" },
  { id: "bas", label: "Jupes & Pantalons", icon: "\u{1F456}" },
  { id: "ensembles", label: "Ensembles", icon: "\u2728" },
  { id: "manteaux", label: "Vestes & Manteaux", icon: "\u{1F9E5}" },
  { id: "traditionnel", label: "Tenues traditionnelles", icon: "\u{1F30D}" },
];

type Garment = {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  colors: string[];
  defaultColor: string;
};

const garments: Garment[] = [
  {
    id: "g1", name: "Robe Ankara drap&eacute;e", category: "robes",
    image: "https://images.unsplash.com/photo-1763256293604-326f823c3bb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBldmVuaW5nJTIwZ293biUyMGx1eHVyeSUyMGZhc2hpb258ZW58MXx8fHwxNzc0MTExNDI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "45 000", colors: ["#D4523A", "#E8A830", "#1A6B3C", "#2D3E8A", "#1A1A1A"], defaultColor: "#D4523A",
  },
  {
    id: "g2", name: "Blazer modern cut", category: "manteaux",
    image: "https://images.unsplash.com/photo-1747172556725-296efe1bfe78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBibGF6ZXIlMjBwcm9mZXNzaW9uYWwlMjBmYXNoaW9uJTIwbW9kZXJufGVufDF8fHx8MTc3NDExMTQyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "38 000", colors: ["#1A1A1A", "#6B4E37", "#D4523A", "#FAF8F5"], defaultColor: "#1A1A1A",
  },
  {
    id: "g3", name: "Robe blanche c&eacute;r&eacute;monie", category: "robes",
    image: "https://images.unsplash.com/photo-1689141957564-d46cc98fe777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB3aGl0ZSUyMGRyZXNzJTIwYnJpZGFsJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQxMTE0MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "72 000", colors: ["#FAF8F5", "#F5E6D0", "#D4C4B0"], defaultColor: "#FAF8F5",
  },
  {
    id: "g4", name: "Jumpsuit afro-chic", category: "ensembles",
    image: "https://images.unsplash.com/photo-1712149463355-0ea04d43187f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBqdW1wc3VpdCUyMGZhc2hpb24lMjBib2xkJTIwbW9kZXJufGVufDF8fHx8MTc3NDExMTQzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "35 500", colors: ["#2D3E8A", "#D4523A", "#1A1A1A", "#E8A830"], defaultColor: "#2D3E8A",
  },
  {
    id: "g5", name: "Tenue casual streetwear", category: "ensembles",
    image: "https://images.unsplash.com/photo-1728402525443-92839fc739ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjYXN1YWwlMjBzdHJlZXR3ZWFyJTIwZmFzaGlvbiUyMGplYW5zfGVufDF8fHx8MTc3NDExMTQzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "28 000", colors: ["#4A6FA5", "#1A1A1A", "#6B6355"], defaultColor: "#4A6FA5",
  },
  {
    id: "g6", name: "Trench coat &eacute;l&eacute;gant", category: "manteaux",
    image: "https://images.unsplash.com/photo-1663044023988-6682a5e55a5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjb2F0JTIwdHJlbmNoJTIwZmFzaGlvbiUyMGF1dHVtbiUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0MTExNDM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "56 000", colors: ["#6B4E37", "#1A1A1A", "#D4C4B0", "#D4523A"], defaultColor: "#6B4E37",
  },
];

type TextureOption = {
  id: string;
  name: string;
  image: string;
};

const textures: TextureOption[] = [
  { id: "t1", name: "Wax africain", image: "https://images.unsplash.com/photo-1669124806284-9e5292a5c24a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmthcmElMjB3YXglMjBwcmludCUyMGZhYnJpYyUyMHNhbXBsZXMlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzQxMTE0MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "t2", name: "Soie satin&eacute;e", image: "https://images.unsplash.com/photo-1758551015352-fa735f167422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2F0aW4lMjBmYWJyaWMlMjB0ZXh0dXJlJTIwc21vb3RoJTIwbHV4dXJpb3VzfGVufDF8fHx8MTc3NDExMTQyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "t3", name: "Lin naturel", image: "https://images.unsplash.com/photo-1762539747176-5d8f166346de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5lbiUyMG5hdHVyYWwlMjBmYWJyaWMlMjB0ZXh0dXJlJTIwYmVpZ2UlMjBjbG9zZXxlbnwxfHx8fDE3NzQxMTE0MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "t4", name: "Coton tiss&eacute;", image: "https://images.unsplash.com/photo-1715890317755-e661735daf6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBmYWJyaWMlMjB3aGl0ZSUyMHRleHR1cmUlMjB3ZWF2ZSUyMGRldGFpbHxlbnwxfHx8fDE3NzQxMTE0Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "t5", name: "Velours profond", image: "https://images.unsplash.com/photo-1606941541965-b9443d27704d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWx2ZXQlMjBmYWJyaWMlMjB0ZXh0dXJlJTIwZGVlcCUyMGJ1cmd1bmR5JTIwcmljaHxlbnwxfHx8fDE3NzQxMTE0MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "t6", name: "Denim brut", image: "https://images.unsplash.com/photo-1770795263583-e2abd887aedc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGZhYnJpYyUyMHRleHR1cmUlMjBibHVlJTIwY2xvc2UlMjB1cCUyMGRldGFpbHxlbnwxfHx8fDE3NzQxMTE0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
];

// ─── Tabs ──────────────────────────────────────────────────────────

type TabId = "avatar" | "pieces" | "couleurs" | "textures";

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "avatar", label: "Avatar", icon: User },
  { id: "pieces", label: "Pi&egrave;ces", icon: Shirt },
  { id: "couleurs", label: "Couleurs", icon: Palette },
  { id: "textures", label: "Textures", icon: Layers },
];

// ─── Component ─────────────────────────────────────────────────────

export function VirtualFitting() {
  const [activeTab, setActiveTab] = React.useState<TabId>("avatar");
  const [selectedAvatar, setSelectedAvatar] = React.useState<Avatar>(avatars[0]);
  const [selectedCategory, setSelectedCategory] = React.useState("robes");
  const [selectedGarment, setSelectedGarment] = React.useState<Garment>(garments[0]);
  const [selectedColor, setSelectedColor] = React.useState(garments[0].defaultColor);
  const [selectedTexture, setSelectedTexture] = React.useState<TextureOption>(textures[0]);
  const [zoom, setZoom] = React.useState(1);
  const [rotation, setRotation] = React.useState(0);
  const [liked, setLiked] = React.useState(false);
  const [genreFilter, setGenreFilter] = React.useState("Femme");
  const [showInfo, setShowInfo] = React.useState(false);
  const [compareMode, setCompareMode] = React.useState(false);
  const [compareGarment, setCompareGarment] = React.useState<Garment | null>(null);

  const filteredAvatars = avatars.filter(a => a.genre === genreFilter);
  const filteredGarments = garments.filter(g => g.category === selectedCategory);

  const handleSelectGarment = (g: Garment) => {
    if (compareMode && selectedGarment) {
      setCompareGarment(g);
    } else {
      setSelectedGarment(g);
      setSelectedColor(g.defaultColor);
    }
  };

  const resetView = () => {
    setZoom(1);
    setRotation(0);
  };

  return (
    <div className="bg-[#FAF8F5]">
      {/* Header */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 pt-10 pb-6">
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <span className="text-[#D4523A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
            Visualisation interactive
          </span>
          <h2 className="text-[#1A1A1A] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.15 }}>
            Essayez, <span className="text-[#E8A830]">comparez</span>, choisissez
          </h2>
          <p className="text-[#6B6355] max-w-2xl mx-auto m-0" style={{ fontSize: "14px", lineHeight: 1.8 }}>
            S&eacute;lectionnez un avatar, explorez les pi&egrave;ces, changez les couleurs et les textures pour imaginer votre tenue id&eacute;ale.
          </p>
        </motion.div>
      </div>

      {/* Main fitting area */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {/* ─── Left: Tabs Panel ─── */}
          <div className="lg:col-span-4 xl:col-span-3 order-2 lg:order-1">
            <div className="bg-white border border-black/5 overflow-hidden">
              {/* Tab bar */}
              <div className="grid grid-cols-4 border-b border-black/5">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex flex-col items-center gap-1.5 py-3.5 transition-colors relative ${
                        isActive ? "text-[#D4523A]" : "text-[#6B6355] hover:text-[#1A1A1A]"
                      }`}
                    >
                      <Icon size={18} />
                      <span style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}
                        dangerouslySetInnerHTML={{ __html: tab.label }}
                      />
                      {isActive && (
                        <motion.div layoutId="tabIndicator" className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#D4523A]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab content */}
              <div className="p-4" style={{ minHeight: "380px" }}>
                <AnimatePresence mode="wait">
                  {/* ── Avatar tab ── */}
                  {activeTab === "avatar" && (
                    <motion.div key="avatar" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                      {/* Genre filter */}
                      <div className="flex gap-2 mb-4">
                        {["Femme", "Homme"].map(g => (
                          <button
                            key={g}
                            onClick={() => setGenreFilter(g)}
                            className={`flex-1 py-2 uppercase tracking-[0.1em] transition-all ${
                              genreFilter === g
                                ? "bg-[#1A1A1A] text-white"
                                : "bg-[#F5F0EB] text-[#6B6355] hover:bg-[#E8E2DA]"
                            }`}
                            style={{ fontSize: "10px", fontWeight: 700 }}
                          >
                            {g}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-2.5">
                        {filteredAvatars.map(av => {
                          const isSelected = selectedAvatar.id === av.id;
                          return (
                            <motion.button
                              key={av.id}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setSelectedAvatar(av)}
                              className={`w-full flex items-center gap-3.5 p-3 transition-all text-left ${
                                isSelected
                                  ? "bg-[#D4523A]/8 border border-[#D4523A]/25"
                                  : "bg-[#FAF8F5] border border-transparent hover:border-black/8"
                              }`}
                            >
                              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border-2" style={{ borderColor: isSelected ? "#D4523A" : "transparent" }}>
                                <ImageWithFallback src={av.image} alt={av.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{av.name}</span>
                                  {isSelected && <Check size={14} className="text-[#D4523A]" />}
                                </div>
                                <span className="text-[#6B6355] block" style={{ fontSize: "11px" }}
                                  dangerouslySetInnerHTML={{ __html: `${av.morphology} &bull; ${av.height} &bull; Taille ${av.size}` }}
                                />
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Custom measurements hint */}
                      <div className="mt-4 p-3 bg-[#E8A830]/8 border border-[#E8A830]/15">
                        <div className="flex items-start gap-2.5">
                          <Ruler size={14} className="text-[#E8A830] mt-0.5 shrink-0" />
                          <div>
                            <span className="text-[#1A1A1A] block" style={{ fontSize: "11px", fontWeight: 700 }}>Mensurations personnalis&eacute;es</span>
                            <span className="text-[#6B6355]" style={{ fontSize: "10px", lineHeight: 1.5 }}>
                              Saisissez vos mesures pour un avatar sur-mesure (bient&ocirc;t disponible).
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ── Pi&egrave;ces tab ── */}
                  {activeTab === "pieces" && (
                    <motion.div key="pieces" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                      {/* Category chips */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {garmentCategories.map(cat => (
                          <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-3 py-1.5 transition-all flex items-center gap-1.5 ${
                              selectedCategory === cat.id
                                ? "bg-[#1A1A1A] text-white"
                                : "bg-[#F5F0EB] text-[#6B6355] hover:bg-[#E8E2DA]"
                            }`}
                            style={{ fontSize: "10px", fontWeight: 700 }}
                          >
                            <span>{cat.icon}</span>
                            <span>{cat.label}</span>
                          </button>
                        ))}
                      </div>

                      {/* Garment list */}
                      <div className="grid grid-cols-2 gap-2.5">
                        {filteredGarments.length === 0 && (
                          <div className="col-span-2 py-10 text-center">
                            <Shirt size={28} className="text-[#6B6355]/20 mx-auto mb-2" />
                            <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>
                              Aucune pi&egrave;ce dans cette cat&eacute;gorie pour le moment.
                            </p>
                          </div>
                        )}
                        {filteredGarments.map(g => {
                          const isSelected = selectedGarment?.id === g.id;
                          const isCompare = compareGarment?.id === g.id;
                          return (
                            <motion.button
                              key={g.id}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => handleSelectGarment(g)}
                              className={`text-left overflow-hidden transition-all relative group ${
                                isSelected
                                  ? "ring-2 ring-[#D4523A]"
                                  : isCompare
                                  ? "ring-2 ring-[#E8A830]"
                                  : "ring-1 ring-black/5 hover:ring-black/15"
                              }`}
                            >
                              <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
                                <ImageWithFallback src={g.image} alt={g.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                              </div>
                              <div className="p-2.5 bg-white">
                                <span className="text-[#1A1A1A] block truncate" style={{ fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: g.name }} />
                                <span className="text-[#D4523A]" style={{ fontSize: "11px", fontWeight: 700 }}>{g.price} FCFA</span>
                                <div className="flex gap-1 mt-1.5">
                                  {g.colors.slice(0, 4).map((c, ci) => (
                                    <div key={ci} className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: c }} />
                                  ))}
                                  {g.colors.length > 4 && <span className="text-[#6B6355]" style={{ fontSize: "9px" }}>+{g.colors.length - 4}</span>}
                                </div>
                              </div>
                              {isSelected && (
                                <div className="absolute top-2 right-2 w-6 h-6 bg-[#D4523A] rounded-full flex items-center justify-center">
                                  <Check size={12} className="text-white" />
                                </div>
                              )}
                              {isCompare && (
                                <div className="absolute top-2 right-2 w-6 h-6 bg-[#E8A830] rounded-full flex items-center justify-center">
                                  <ArrowLeftRight size={12} className="text-white" />
                                </div>
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Show all categories hint */}
                      {filteredGarments.length > 0 && (
                        <p className="text-center mt-3 text-[#6B6355] m-0" style={{ fontSize: "11px" }}>
                          Explorez d'autres cat&eacute;gories ci-dessus
                        </p>
                      )}
                    </motion.div>
                  )}

                  {/* ── Couleurs tab ── */}
                  {activeTab === "couleurs" && (
                    <motion.div key="couleurs" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                      <p className="text-[#6B6355] mb-4 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                        Changez la couleur de la pi&egrave;ce s&eacute;lectionn&eacute;e pour explorer diff&eacute;rents rendus.
                      </p>

                      {/* Current piece info */}
                      <div className="flex items-center gap-3 p-3 bg-[#F5F0EB] mb-5">
                        <div className="w-10 h-10 overflow-hidden shrink-0">
                          <ImageWithFallback src={selectedGarment.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <span className="text-[#1A1A1A] block" style={{ fontSize: "12px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: selectedGarment.name }} />
                          <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>{selectedGarment.colors.length} couleurs disponibles</span>
                        </div>
                      </div>

                      {/* Color grid */}
                      <div className="mb-6">
                        <span className="text-[#1A1A1A] block mb-3" style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Couleurs de la pi&egrave;ce</span>
                        <div className="flex flex-wrap gap-3">
                          {selectedGarment.colors.map((c, ci) => (
                            <button
                              key={ci}
                              onClick={() => setSelectedColor(c)}
                              className={`w-10 h-10 rounded-full transition-all ${
                                selectedColor === c ? "ring-2 ring-offset-2 ring-[#D4523A] scale-110" : "ring-1 ring-black/10 hover:scale-105"
                              }`}
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Extended palette */}
                      <div>
                        <span className="text-[#1A1A1A] block mb-3" style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Palette &eacute;tendue</span>
                        <div className="grid grid-cols-7 gap-2">
                          {[
                            "#D4523A", "#E8A830", "#C04030", "#B8432E", "#7C3AED", "#2D3E8A", "#1A6B3C",
                            "#10B981", "#F59E0B", "#6B4E37", "#D4568A", "#4A6FA5", "#8B5CF6", "#EC4899",
                            "#1A1A1A", "#3A3A3A", "#6B6355", "#9CA3AF", "#D4C4B0", "#F5E6D0", "#FAF8F5",
                          ].map((c, ci) => (
                            <button
                              key={ci}
                              onClick={() => setSelectedColor(c)}
                              className={`w-full aspect-square rounded-sm transition-all ${
                                selectedColor === c ? "ring-2 ring-offset-1 ring-[#D4523A]" : "ring-1 ring-black/8 hover:ring-black/20"
                              }`}
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Selected color info */}
                      <div className="mt-5 flex items-center gap-3 p-3 bg-white border border-black/5">
                        <div className="w-8 h-8 rounded-full border border-black/10" style={{ backgroundColor: selectedColor }} />
                        <div>
                          <span className="text-[#1A1A1A] block" style={{ fontSize: "11px", fontWeight: 700 }}>Couleur active</span>
                          <span className="text-[#6B6355] uppercase" style={{ fontSize: "10px" }}>{selectedColor}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ── Textures tab ── */}
                  {activeTab === "textures" && (
                    <motion.div key="textures" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                      <p className="text-[#6B6355] mb-4 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                        Appliquez diff&eacute;rentes textures &agrave; la pi&egrave;ce pour visualiser le rendu mati&egrave;re.
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {textures.map(tex => {
                          const isSelected = selectedTexture.id === tex.id;
                          return (
                            <motion.button
                              key={tex.id}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => setSelectedTexture(tex)}
                              className={`text-left overflow-hidden transition-all ${
                                isSelected ? "ring-2 ring-[#D4523A]" : "ring-1 ring-black/5 hover:ring-black/15"
                              }`}
                            >
                              <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                                <ImageWithFallback src={tex.image} alt={tex.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                              </div>
                              <div className="p-2.5 bg-white flex items-center justify-between">
                                <span className="text-[#1A1A1A]" style={{ fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: tex.name }} />
                                {isSelected && <Check size={12} className="text-[#D4523A]" />}
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Texture info */}
                      <div className="mt-4 p-3 bg-[#FAF8F5] border border-black/5">
                        <div className="flex items-start gap-2.5">
                          <Info size={14} className="text-[#E8A830] mt-0.5 shrink-0" />
                          <span className="text-[#6B6355]" style={{ fontSize: "10px", lineHeight: 1.6 }}>
                            La simulation de texture donne un aper&ccedil;u indicatif du rendu mati&egrave;re. Le r&eacute;sultat final peut varier.
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* ─── Center: Preview area ─── */}
          <div className="lg:col-span-5 xl:col-span-6 order-1 lg:order-2">
            <div className="bg-white border border-black/5 overflow-hidden">
              {/* Toolbar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-black/5">
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setZoom(z => Math.max(0.6, z - 0.15))} className="p-2 hover:bg-[#F5F0EB] rounded-full transition-colors" title="Zoom arrière">
                    <ZoomOut size={16} className="text-[#6B6355]" />
                  </button>
                  <span className="text-[#6B6355] mx-1" style={{ fontSize: "10px", fontWeight: 700 }}>{Math.round(zoom * 100)}%</span>
                  <button onClick={() => setZoom(z => Math.min(2, z + 0.15))} className="p-2 hover:bg-[#F5F0EB] rounded-full transition-colors" title="Zoom avant">
                    <ZoomIn size={16} className="text-[#6B6355]" />
                  </button>
                  <div className="w-px h-5 bg-black/8 mx-2" />
                  <button onClick={() => setRotation(r => r + 90)} className="p-2 hover:bg-[#F5F0EB] rounded-full transition-colors" title="Rotation">
                    <RotateCcw size={16} className="text-[#6B6355]" />
                  </button>
                  <button onClick={resetView} className="p-2 hover:bg-[#F5F0EB] rounded-full transition-colors" title="R&eacute;initialiser">
                    <RefreshCw size={16} className="text-[#6B6355]" />
                  </button>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => { setCompareMode(!compareMode); setCompareGarment(null); }}
                    className={`p-2 rounded-full transition-colors ${compareMode ? "bg-[#E8A830]/15 text-[#E8A830]" : "hover:bg-[#F5F0EB] text-[#6B6355]"}`}
                    title="Mode comparaison"
                  >
                    <ArrowLeftRight size={16} />
                  </button>
                  <button onClick={() => setShowInfo(!showInfo)} className="p-2 hover:bg-[#F5F0EB] rounded-full transition-colors" title="Informations">
                    <SlidersHorizontal size={16} className="text-[#6B6355]" />
                  </button>
                </div>
              </div>

              {/* Preview viewport */}
              <div className="relative bg-gradient-to-b from-[#F5F0EB] to-[#EBE5DD] overflow-hidden" style={{ minHeight: "520px" }}>
                {/* Compare mode split */}
                {compareMode && compareGarment ? (
                  <div className="grid grid-cols-2 h-full" style={{ minHeight: "520px" }}>
                    <div className="relative overflow-hidden border-r border-black/8">
                      <motion.div
                        className="w-full h-full"
                        style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
                      >
                        <ImageWithFallback src={selectedGarment.image} alt="" className="w-full h-full object-cover" style={{ minHeight: "520px" }} />
                      </motion.div>
                      <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5">
                        <span className="text-[#1A1A1A]" style={{ fontSize: "10px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: selectedGarment.name }} />
                      </div>
                    </div>
                    <div className="relative overflow-hidden">
                      <motion.div
                        className="w-full h-full"
                        style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
                      >
                        <ImageWithFallback src={compareGarment.image} alt="" className="w-full h-full object-cover" style={{ minHeight: "520px" }} />
                      </motion.div>
                      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5">
                        <span className="text-[#1A1A1A]" style={{ fontSize: "10px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: compareGarment.name }} />
                      </div>
                    </div>
                    {/* Center divider */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#E8A830] rounded-full flex items-center justify-center shadow-lg">
                      <ArrowLeftRight size={16} className="text-white" />
                    </div>
                  </div>
                ) : (
                  /* Normal mode: avatar + garment overlay */
                  <div className="relative" style={{ minHeight: "520px" }}>
                    {/* Avatar silhouette layer */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <div className="relative w-[85%] max-w-[380px]" style={{ aspectRatio: "3/4.5" }}>
                        <ImageWithFallback src={selectedAvatar.image} alt={selectedAvatar.name} className="w-full h-full object-cover object-top" style={{ filter: "brightness(1.02)" }} />
                        {/* Color overlay simulation */}
                        <div className="absolute inset-0 mix-blend-multiply opacity-20 transition-colors duration-500" style={{ backgroundColor: selectedColor }} />
                        {/* Texture overlay */}
                        <div className="absolute inset-0 mix-blend-overlay opacity-15">
                          <ImageWithFallback src={selectedTexture.image} alt="" className="w-full h-full object-cover" style={{ opacity: 0.6 }} />
                        </div>
                      </div>
                    </motion.div>

                    {/* Garment overlay floating */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={selectedGarment.id}
                      className="absolute bottom-5 right-5 w-28 bg-white shadow-xl border border-black/5 overflow-hidden cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div style={{ aspectRatio: "3/4" }}>
                        <ImageWithFallback src={selectedGarment.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="p-2">
                        <span className="text-[#1A1A1A] block truncate" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: selectedGarment.name }} />
                        <div className="flex gap-1 mt-1">
                          {selectedGarment.colors.slice(0, 3).map((c, ci) => (
                            <div key={ci} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c, border: c === selectedColor ? "2px solid #D4523A" : "1px solid rgba(0,0,0,0.1)" }} />
                          ))}
                        </div>
                      </div>
                    </motion.div>

                    {/* Texture indicator */}
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="absolute top-5 left-5 bg-white/90 backdrop-blur-sm px-3 py-2 flex items-center gap-2 border border-black/5"
                    >
                      <div className="w-6 h-6 rounded-sm overflow-hidden">
                        <ImageWithFallback src={selectedTexture.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[#1A1A1A]" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: selectedTexture.name }} />
                    </motion.div>

                    {/* Color indicator */}
                    <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-sm px-3 py-2 flex items-center gap-2 border border-black/5">
                      <div className="w-5 h-5 rounded-full border border-black/10" style={{ backgroundColor: selectedColor }} />
                      <span className="text-[#6B6355] uppercase" style={{ fontSize: "9px", fontWeight: 700 }}>{selectedColor}</span>
                    </div>
                  </div>
                )}

                {/* Compare mode banner */}
                {compareMode && !compareGarment && (
                  <div className="absolute inset-x-0 bottom-0 bg-[#E8A830] text-white px-4 py-3 text-center">
                    <span style={{ fontSize: "12px", fontWeight: 700 }}>
                      Mode comparaison actif &mdash; S&eacute;lectionnez une deuxi&egrave;me pi&egrave;ce dans l'onglet Pi&egrave;ces
                    </span>
                  </div>
                )}
              </div>

              {/* Info panel (toggle) */}
              <AnimatePresence>
                {showInfo && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-black/5"
                  >
                    <div className="p-5 bg-white">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div>
                          <span className="text-[#6B6355] block mb-1" style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Avatar</span>
                          <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{selectedAvatar.name}</span>
                          <span className="text-[#6B6355] block" style={{ fontSize: "10px" }} dangerouslySetInnerHTML={{ __html: selectedAvatar.morphology }} />
                        </div>
                        <div>
                          <span className="text-[#6B6355] block mb-1" style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Pi&egrave;ce</span>
                          <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: selectedGarment.name }} />
                          <span className="text-[#D4523A] block" style={{ fontSize: "10px", fontWeight: 700 }}>{selectedGarment.price} FCFA</span>
                        </div>
                        <div>
                          <span className="text-[#6B6355] block mb-1" style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Texture</span>
                          <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: selectedTexture.name }} />
                        </div>
                        <div>
                          <span className="text-[#6B6355] block mb-1" style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Mensurations</span>
                          <span className="text-[#1A1A1A]" style={{ fontSize: "13px", fontWeight: 700 }}>{selectedAvatar.height}</span>
                          <span className="text-[#6B6355] block" style={{ fontSize: "10px" }}>Taille {selectedAvatar.size}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ─── Right: Actions + Summary ─── */}
          <div className="lg:col-span-3 order-3">
            <div className="space-y-4">
              {/* Current selection summary */}
              <div className="bg-white border border-black/5 p-5">
                <span className="text-[#D4523A] block mb-4 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                  Votre s&eacute;lection
                </span>

                {/* Avatar mini */}
                <div className="flex items-center gap-3 pb-3 border-b border-black/5 mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <ImageWithFallback src={selectedAvatar.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[#1A1A1A] block" style={{ fontSize: "12px", fontWeight: 700 }}>{selectedAvatar.name}</span>
                    <span className="text-[#6B6355]" style={{ fontSize: "10px" }} dangerouslySetInnerHTML={{ __html: `${selectedAvatar.morphology} &bull; ${selectedAvatar.genre}` }} />
                  </div>
                </div>

                {/* Garment */}
                <div className="flex items-center gap-3 pb-3 border-b border-black/5 mb-3">
                  <div className="w-10 h-10 overflow-hidden">
                    <ImageWithFallback src={selectedGarment.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[#1A1A1A] block truncate" style={{ fontSize: "12px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: selectedGarment.name }} />
                    <span className="text-[#D4523A]" style={{ fontSize: "11px", fontWeight: 700 }}>{selectedGarment.price} FCFA</span>
                  </div>
                </div>

                {/* Color & Texture */}
                <div className="flex items-center gap-4 pb-3 border-b border-black/5 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full border border-black/10" style={{ backgroundColor: selectedColor }} />
                    <span className="text-[#6B6355] uppercase" style={{ fontSize: "9px", fontWeight: 700 }}>{selectedColor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-sm overflow-hidden">
                      <ImageWithFallback src={selectedTexture.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: selectedTexture.name }} />
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2.5 mt-4">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#D4523A] text-white uppercase tracking-[0.12em] hover:bg-[#C04030] transition-colors"
                    style={{ fontSize: "11px", fontWeight: 700 }}
                  >
                    <ShoppingBag size={16} />
                    Ajouter au panier
                  </motion.button>
                  <div className="grid grid-cols-3 gap-2">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setLiked(!liked)}
                      className={`flex items-center justify-center gap-1.5 py-2.5 transition-colors ${
                        liked ? "bg-[#D4523A]/10 text-[#D4523A]" : "bg-[#F5F0EB] text-[#6B6355] hover:text-[#D4523A]"
                      }`}
                    >
                      <Heart size={14} fill={liked ? "#D4523A" : "none"} />
                      <span style={{ fontSize: "9px", fontWeight: 700 }}>Favori</span>
                    </motion.button>
                    <button className="flex items-center justify-center gap-1.5 py-2.5 bg-[#F5F0EB] text-[#6B6355] hover:text-[#1A1A1A] transition-colors">
                      <Share2 size={14} />
                      <span style={{ fontSize: "9px", fontWeight: 700 }}>Partager</span>
                    </button>
                    <button className="flex items-center justify-center gap-1.5 py-2.5 bg-[#F5F0EB] text-[#6B6355] hover:text-[#1A1A1A] transition-colors">
                      <Download size={14} />
                      <span style={{ fontSize: "9px", fontWeight: 700 }}>Sauver</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Tips card */}
              <div className="bg-[#1A1A1A] p-5 text-white">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={14} className="text-[#E8A830]" />
                  <span className="text-[#E8A830] uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700 }}>Conseils</span>
                </div>
                <ul className="m-0 pl-4 space-y-2" style={{ fontSize: "11px", lineHeight: 1.6, color: "rgba(255,255,255,0.6)" }}>
                  <li>Comparez deux pi&egrave;ces avec le mode comparaison</li>
                  <li>Changez d'avatar pour voir le rendu sur diff&eacute;rentes morphologies</li>
                  <li>Zoomez sur les textures pour appr&eacute;cier les d&eacute;tails</li>
                  <li>Essayez plusieurs couleurs avant de choisir</li>
                </ul>
              </div>

              {/* Guide des tailles */}
              <button className="w-full flex items-center justify-between p-4 bg-white border border-black/5 hover:border-[#E8A830]/30 transition-colors group">
                <div className="flex items-center gap-3">
                  <Ruler size={18} className="text-[#E8A830]" />
                  <div className="text-left">
                    <span className="text-[#1A1A1A] block" style={{ fontSize: "12px", fontWeight: 700 }}>Guide des tailles</span>
                    <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>Trouvez votre taille parfaite</span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#6B6355] group-hover:text-[#E8A830] transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}