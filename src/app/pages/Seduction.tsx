import React from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import {
  ArrowRight, Heart, Sparkles, Feather, Sun, Star, Clock, Flame,
  ShoppingBag, BookOpen, Lightbulb, Check, ChevronRight, Tag, Filter,
  Bookmark, Share2, MessageCircle, ThumbsUp, Eye, Gift, Minus, Plus,
  Shirt, Droplets, Flower2, Zap, Wine, Footprints, Palette,
  MapPin, Calendar, Users, Coffee, Music, Utensils,
  Gem, Crown, Orbit, Layers,
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const seductionIconMap: Record<string, React.ElementType> = {
  style: Shirt, beaute: Palette, attitude: Sparkles, parfum: Flower2, soins: Droplets,
};
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

// ─── Images ────────────────────────────────────────────────────
const images = {
  hero: "https://images.unsplash.com/photo-1673447067622-bbc8a34e2c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwY29uZmlkZW5jZSUyMHNlZHVjdGlvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mzc4NTY2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  redDress: "https://images.unsplash.com/photo-1508829298730-713792c22189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHJlZCUyMGRyZXNzJTIwc2Vuc3VhbCUyMGV2ZW5pbmclMjBnbGFtb3VyfGVufDF8fHx8MTc3Mzc4NTY2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  glow: "https://images.unsplash.com/photo-1761207054290-6d855fce88b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtYWtldXAlMjBiZWF1dHklMjBnbG93JTIwcmFkaWFudHxlbnwxfHx8fDE3NzM3ODU2Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  perfume: "https://images.unsplash.com/photo-1760113559708-84e7a148ec68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBlcmZ1bWUlMjBsdXh1cnklMjBmcmFncmFuY2UlMjBib3R0bGV8ZW58MXx8fHwxNzczNzg1NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  posture: "https://images.unsplash.com/photo-1623578240321-211cdc54ae16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNvbmZpZGVuY2UlMjBwb3N0dXJlJTIwc2lsaG91ZXR0ZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzczNzg1NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  burgundy: "https://images.unsplash.com/photo-1730140495891-c7dda2c8acdd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBidXJndW5keSUyMGRyZXNzJTIwZXZlbmluZyUyMHNvcGhpc3RpY2F0ZWR8ZW58MXx8fHwxNzczNzg1NjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  lipstick: "https://images.unsplash.com/photo-1644672014230-cf7cf1abed27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBib2xkJTIwbGlwc3RpY2slMjBiZWF1dHklMjBjbG9zZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mzc4NTY3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  // Images Figma fournies — utilisées sur la page
  seduction1: "figma:asset/b5c923ad7301de510d9b329dc087926da74ccbf7.png",
  seduction2: "figma:asset/9979b0d873ec9bb0ad1d007d72456de45e12b29a.png",
  seduction3: "figma:asset/96ff0685e8ce8c585364774866af5d8d9559cbc5.png",
  seduction4: "figma:asset/6d6de6eda1e52ab4b7d53e5019c697e1f546e6d8.png",
  seduction5: "figma:asset/aacbc89efc2a5b7c789187b2e22b4d38c8fe9a2c.png",
  seduction6: "figma:asset/786c3dfd9802d6f5b3f70926bd621fda8c30bdfc.png",
  seduction7: "figma:asset/d9bd1a2a6337aacb61b804e6cb2881da1c49b6fc.png",
  seduction8: "figma:asset/730cb7671b5ce087d9b53b2c2761453c429391bb.png",
  seduction9: "figma:asset/b5c923ad7301de510d9b329dc087926da74ccbf7.png",
  seduction10: "figma:asset/9979b0d873ec9bb0ad1d007d72456de45e12b29a.png",
  // Boutique
  lingerie: "https://images.unsplash.com/photo-1732807340820-fd8f85fe6173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwbGluZ2VyaWUlMjBlbGVnYW50JTIwbGFjZSUyMGdpZnR8ZW58MXx8fHwxNzczNzg1OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  candle: "https://images.unsplash.com/photo-1768413292047-116be08f120c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYW5kbGUlMjByb21hbnRpYyUyMGF0bW9zcGhlcmV8ZW58MXx8fHwxNzczNzg1OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  jewelry: "https://images.unsplash.com/photo-1764348115339-fc6bcb600463?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYm9keSUyMGpld2VscnklMjBjaGFpbiUyMG5lY2tsYWNlfGVufDF8fHx8MTc3Mzc4NTk3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  lipstickProduct: "https://images.unsplash.com/photo-1770981667014-677a0bf91663?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBsaXBzdGljayUyMGNvc21ldGljcyUyMGx1eHVyeSUyMHR1YmV8ZW58MXx8fHwxNzczNzg1OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  robe: "https://images.unsplash.com/photo-1683285422759-bc3454ad273f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwcm9iZSUyMHNhdGluJTIwZWxlZ2FudCUyMGJlZHJvb218ZW58MXx8fHwxNzczNzg1OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  oil: "https://images.unsplash.com/photo-1672015521020-ab4f86d5cc00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3NlbnRpYWwlMjBvaWwlMjBtYXNzYWdlJTIwc2VsZiUyMGNhcmV8ZW58MXx8fHwxNzczNzg1OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  // Blog extra
  mirror: "https://images.unsplash.com/photo-1662479065066-830eb3f4b1e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBuYXR1cmFsJTIwaGFpciUyMHNlbGYlMjBsb3ZlJTIwbWlycm9yfGVufDF8fHx8MTc3Mzc4NTk3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dateNight: "https://images.unsplash.com/photo-1653152987833-1c1aa09ab3dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRhdGUlMjBuaWdodCUyMG91dGZpdCUyMGVsZWdhbnQlMjBkaW5uZXJ8ZW58MXx8fHwxNzczNzg1OTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  serum: "https://images.unsplash.com/photo-1765794828819-83e10ceb321d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlcyUyMGJlYXV0eXxlbnwxfHx8fDE3NzM3ODU5NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wellness: "https://images.unsplash.com/photo-1554244933-d876deb6b2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB5b2dhJTIwbWVkaXRhdGlvbiUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Mzc4NTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ─── Images Parure & Lingerie ──────────────────────────────────
const parureImages = {
  waistBeads: "https://images.unsplash.com/photo-1606094092594-93c09d76b721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB3YWlzdCUyMGJlYWRzJTIwamV3ZWxyeSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDEwOTYyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  lingerieElegant: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBsYWNlJTIwbGluZ2VyaWUlMjBlbGVnYW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MTA5NjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  ritualOils: "https://images.unsplash.com/photo-1648203276014-20f97ba1f817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGVhJTIwYnV0dGVyJTIwbmF0dXJhbCUyMG9pbHMlMjBBZnJpY2FuJTIwc2tpbmNhcmUlMjByaXR1YWx8ZW58MXx8fHwxNzc0MTA5NjI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  signatureStyle: "https://images.unsplash.com/photo-1761937841527-fac9281e53fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwZXJmdW1lJTIwZnJhZ3JhbmNlJTIwZWxlZ2FudCUyMHNpZ25hdHVyZXxlbnwxfHx8fDE3NzQxMDk2MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bodyJewelry: "https://images.unsplash.com/photo-1767096612165-b5a33caa48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYm9keSUyMGpld2VscnklMjBnb2xkJTIwY2hhaW5zJTIwYWRvcm5tZW50fGVufDF8fHx8MTc3NDEwOTYyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  silkDraped: "https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwZHJhcGVkJTIwZmFicmljJTIwc2Vuc3VhbCUyMHRleHR1cmUlMjBsdXh1cnl8ZW58MXx8fHwxNzc0MTA5NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ─── Data Parure ──────────────────────────────────────────────
const _parureImg = [
  "https://images.unsplash.com/photo-1583833580331-f922b2f765a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2Fpc3QlMjBiZWFkcyUyMGNvbG9yZnVsJTIwdHJhZGl0aW9uYWwlMjBvcm5hbWVudHxlbnwxfHx8fDE3NzQxMTAxMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1659806403697-6b3c57c4f2b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYm9keSUyMGNoYWluJTIwaGlwJTIwamV3ZWxyeSUyMGZlbWluaW5lfGVufDF8fHx8MTc3NDExMDE0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1762492138496-2e6de5815e6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWNvcmF0aXZlJTIwYmVsbHMlMjBvcm5hbWVudCUyMGhhbmRtYWRlJTIwY3JhZnR8ZW58MXx8fHwxNzc0MTEwMTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1731135227461-b5d5e709f0cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYm9keSUyMGFkb3JubWVudCUyMGNlcmVtb25pYWwlMjBmZW1pbmluZXxlbnwxfHx8fDE3NzQxMTAxNDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1732950217297-37021a5594d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWxseSUyMGpld2VscnklMjBib2R5JTIwcGllcmNpbmclMjBvcm5hbWVudHxlbnwxfHx8fDE3NzQxMTAxNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwZHJhcGVkJTIwZmFicmljJTIwc2Vuc3VhbCUyMHRleHR1cmUlMjBsdXh1cnl8ZW58MXx8fHwxNzc0MTA5NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1748102370945-b6cacc03cc04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2F4JTIwZmFicmljJTIwY29sb3JmdWwlMjB0ZXh0aWxlJTIwd3JhcHxlbnwxfHx8fDE3NzQxMTAxNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1606603050383-42d5c4e72031?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2NhcmYlMjB2ZWlsJTIwZWxlZ2FudCUyMGZhYnJpYyUyMGRyYXBlZHxlbnwxfHx8fDE3NzQxMTAxMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1758995116383-f51775896add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYW5rbGUlMjBicmFjZWxldCUyMGpld2VscnklMjBlbGVnYW50fGVufDF8fHx8MTc3NDExMDEzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1767096612165-b5a33caa48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYm9keSUyMGpld2VscnklMjBnb2xkJTIwY2hhaW5zJTIwYWRvcm5tZW50fGVufDF8fHx8MTc3NDEwOTYyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1757140448695-826a34fb67d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW5jZSUyMGFjY2Vzc29yaWVzJTIwYmVhZGVkJTIwbW92ZW1lbnQlMjBBZnJpY2FufGVufDF8fHx8MTc3NDExMDE0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1707441277433-4f168991584b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwaGFpciUyMG9ybmFtZW50JTIwcGlucyUyMGFjY2Vzc29yeXxlbnwxfHx8fDE3NzQxMTAxMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1606094092594-93c09d76b721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB3YWlzdCUyMGJlYWRzJTIwamV3ZWxyeSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDEwOTYyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1582803112160-1e4418e285a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnaWZ0JTIwYm94JTIwamV3ZWxyeSUyMGZlbWluaW5lJTIwcHJlc2VudHxlbnwxfHx8fDE3NzQxMTAxNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
];
const parureProducts = [
  "Perles de taille traditionnelles", "Cha\u00eenes et bijoux de hanches", "Clochettes de taille d\u00e9coratives",
  "Parures corporelles africaines", "Bijoux de ventre et bijoux de peau", "Tissus drap\u00e9s sensuels",
  "Pagnes fins et \u00e9toffes l\u00e9g\u00e8res", "Voiles d\u00e9coratifs et foulards", "Bracelets de chevilles",
  "Colliers symboliques ras-du-cou", "Accessoires de danse et mouvement", "Ornements de coiffure",
  "Parures de c\u00e9r\u00e9monie f\u00e9minine", "Coffrets parure & f\u00e9minit\u00e9",
].map((name, i) => ({ name, price: ["8 500","14 500","6 500","22 000","18 500","12 000","9 500","7 500","5 500","16 000","11 000","8 000","35 000","28 500"][i] + " FCFA", image: _parureImg[i] }));

const _lingerieImg = [
  "https://images.unsplash.com/photo-1732807340820-fd8f85fe6173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWNlJTIwYnJhbGV0dGUlMjBsaW5nZXJpZSUyMGVsZWdhbnQlMjBmZW1pbmluZXxlbnwxfHx8fDE3NzQxMTAxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1732807340820-fd8f85fe6173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWNlJTIwYnJhbGV0dGUlMjBsaW5nZXJpZSUyMGVsZWdhbnQlMjBmZW1pbmluZXxlbnwxfHx8fDE3NzQxMTAxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1564139676155-afc1bb95745c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1pc29sZSUyMHNhdGluJTIwdG9wJTIwZWxlZ2FudCUyMGZlbWluaW5lfGVufDF8fHx8MTc3NDExMDE0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1564139676155-afc1bb95745c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1pc29sZSUyMHNhdGluJTIwdG9wJTIwZWxlZ2FudCUyMGZlbWluaW5lfGVufDF8fHx8MTc3NDExMDE0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1598818384768-da214369b977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5c3VpdCUyMHNoYXBld2VhciUyMGZlbWluaW5lJTIwc2VhbWxlc3N8ZW58MXx8fHwxNzc0MTEwMTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBsYWNlJTIwbGluZ2VyaWUlMjBlbGVnYW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MTA5NjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1673855946021-41263edd904f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwa2ltb25vJTIwcm9iZSUyMGVsZWdhbnQlMjBib3Vkb2lyfGVufDF8fHx8MTc3NDExMDE0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1564139676155-afc1bb95745c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1pc29sZSUyMHNhdGluJTIwdG9wJTIwZWxlZ2FudCUyMGZlbWluaW5lfGVufDF8fHx8MTc3NDExMDE0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1598818384768-da214369b977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5c3VpdCUyMHNoYXBld2VhciUyMGZlbWluaW5lJTIwc2VhbWxlc3N8ZW58MXx8fHwxNzc0MTEwMTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1732807340820-fd8f85fe6173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWNlJTIwYnJhbGV0dGUlMjBsaW5nZXJpZSUyMGVsZWdhbnQlMjBmZW1pbmluZXxlbnwxfHx8fDE3NzQxMTAxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBsYWNlJTIwbGluZ2VyaWUlMjBlbGVnYW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MTA5NjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1748102370945-b6cacc03cc04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2F4JTIwZmFicmljJTIwY29sb3JmdWwlMjB0ZXh0aWxlJTIwd3JhcHxlbnwxfHx8fDE3NzQxMTAxNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1673855946021-41263edd904f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwa2ltb25vJTIwcm9iZSUyMGVsZWdhbnQlMjBib3Vkb2lyfGVufDF8fHx8MTc3NDExMDE0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1759563874745-47e35c0a9572?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5nZXJpZSUyMGdpZnQlMjBib3glMjBzZXQlMjBsdXh1cnklMjBmZW1pbmluZXxlbnwxfHx8fDE3NzQxMTAxNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
];
const lingerieProducts = [
  "Ensembles de lingerie raffin\u00e9s", "Soutiens-gorge en dentelle", "Brassi\u00e8res douces et \u00e9l\u00e9gantes",
  "Culottes fines et shortys", "Bodys sensuels", "Nuisettes et d\u00e9shabill\u00e9s",
  "Kimonos l\u00e9gers", "Caracos et tops satin\u00e9s", "Gu\u00eapi\u00e8res sculptantes",
  "Bas et jarreti\u00e8res", "Lingerie voile transparent", "Lingerie motifs africains",
  "Pi\u00e8ces premium occasions sp\u00e9ciales", "Coffrets lingerie & accessoires",
].map((name, i) => ({ name, price: ["32 000","18 500","14 000","8 500","24 500","28 000","22 000","12 500","26 000","9 500","19 500","34 000","45 000","52 000"][i] + " FCFA", image: _lingerieImg[i] }));

const _rituelsImg = [
  "https://images.unsplash.com/photo-1768983298275-942312c9b446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3NlbnRpYWwlMjBvaWwlMjBib3R0bGUlMjBhbWJlciUyMGdsYXNzJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzQxMTAxNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1611073615830-9f76902c10fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNzYWdlJTIwb2lsJTIwaGFuZHMlMjBzcGElMjB0cmVhdG1lbnQlMjByZWxheHxlbnwxfHx8fDE3NzQxMTAxNjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1739981248829-ac9d4a6fecfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGVhJTIwYnV0dGVyJTIwamFyJTIwbmF0dXJhbCUyMHNraW5jYXJlJTIwQWZyaWNhbnxlbnwxfHx8fDE3NzQxMTAxNTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1638609927040-8a7e97cd9d6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwbG90aW9uJTIwY3JlYW0lMjBtb2lzdHVyaXplciUyMGx1eHVyeSUyMHByb2R1Y3R8ZW58MXx8fHwxNzc0MTEwMTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1643171785612-163ed13cf1b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwc2NydWIlMjBleGZvbGlhbnQlMjBuYXR1cmFsJTIwY29jb251dHxlbnwxfHx8fDE3NzQxMTAxNTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1730378616989-499041edc37a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwc29hcCUyMGhhbmRtYWRlJTIwbmF0dXJhbCUyMGJhcnxlbnwxfHx8fDE3NzQxMTAxNTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1648203276014-20f97ba1f817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGVhJTIwYnV0dGVyJTIwbmF0dXJhbCUyMG9pbHMlMjBBZnJpY2FuJTIwc2tpbmNhcmUlMjByaXR1YWx8ZW58MXx8fHwxNzc0MTA5NjI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1768983298275-942312c9b446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3NlbnRpYWwlMjBvaWwlMjBib3R0bGUlMjBhbWJlciUyMGdsYXNzJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzQxMTAxNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1764395294549-686b3808320f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwbWlzdCUyMHNwcmF5JTIwZnJhZ3JhbmNlJTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwxfHx8fDE3NzQxMTAxNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1693996047008-1b6210099be1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwcG93ZGVyJTIwY29zbWV0aWMlMjBlbGVnYW50JTIwcHJvZHVjdHxlbnwxfHx8fDE3NzQxMTAxNjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1426244434402-9d59aceabbf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmNlbnNlJTIwc3RpY2tzJTIwYXJvbWF0aWMlMjBhdG1vc3BoZXJlJTIwcml0dWFsfGVufDF8fHx8MTc3NDExMDE1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1649344164842-3196fd796ac0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXR1YWwlMjBjYW5kbGUlMjBsdXh1cnklMjBhcm9tYXRoZXJhcHklMjBzb3klMjB3YXh8ZW58MXx8fHwxNzc0MTEwMTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1739981248829-ac9d4a6fecfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGVhJTIwYnV0dGVyJTIwamFyJTIwbmF0dXJhbCUyMHNraW5jYXJlJTIwQWZyaWNhbnxlbnwxfHx8fDE3NzQxMTAxNTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1761864293840-cf73a186bff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMGdpZnQlMjBib3glMjBuYXR1cmFsJTIwcHJvZHVjdHMlMjBzcGF8ZW58MXx8fHwxNzc0MTEwMTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
];
const rituelsProducts = [
  "Huiles corporelles parfum\u00e9es", "Huiles de massage", "Beurres corporels naturels",
  "Laits hydratants corps", "Gommages corporels", "Savons artisanaux",
  "Mac\u00e9rats de plantes", "Fioles parfum\u00e9es et \u00e9lixirs", "Brumes parfum\u00e9es",
  "Poudres corporelles", "Encens et ambiance", "Bougies rituel sensoriel",
  "Pr\u00e9parations karit\u00e9, cacao, coco", "Coffrets bien-\u00eatre soin du corps",
].map((name, i) => ({ name, price: ["12 500","14 000","9 500","8 000","11 000","4 500","16 000","18 500","13 000","7 500","6 000","15 000","10 500","38 000"][i] + " FCFA", image: _rituelsImg[i] }));

const _styleImg = [
  "https://images.unsplash.com/photo-1771757333317-8023b0646881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwc2tpbiUyMG9pbCUyMGx1eHVyeSUyMGdvbGQlMjBib3R0bGV8ZW58MXx8fHwxNzc0MTEwMTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1764395294549-686b3808320f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwbWlzdCUyMHNwcmF5JTIwZnJhZ3JhbmNlJTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwxfHx8fDE3NzQxMTAxNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1723922969507-5285cff3d8a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmb3VsYXJkJTIwaGVhZHdyYXAlMjBBZnJpY2FuJTIwZmFzaGlvbiUyMHN0eWxlfGVufDF8fHx8MTc3NDExMDE2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1677316732918-e1acafda522c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWduYXR1cmUlMjByaW5nJTIwamV3ZWxyeSUyMHN0YXRlbWVudCUyMGJvbGR8ZW58MXx8fHwxNzc0MTEwMTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1606603050383-42d5c4e72031?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2NhcmYlMjB2ZWlsJTIwZWxlZ2FudCUyMGZhYnJpYyUyMGRyYXBlZHxlbnwxfHx8fDE3NzQxMTAxMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1767096612165-b5a33caa48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYm9keSUyMGpld2VscnklMjBnb2xkJTIwY2hhaW5zJTIwYWRvcm5tZW50fGVufDF8fHx8MTc3NDEwOTYyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwZHJhcGVkJTIwZmFicmljJTIwc2Vuc3VhbCUyMHRleHR1cmUlMjBsdXh1cnl8ZW58MXx8fHwxNzc0MTA5NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1638609927040-8a7e97cd9d6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwbG90aW9uJTIwY3JlYW0lMjBtb2lzdHVyaXplciUyMGx1eHVyeSUyMHByb2R1Y3R8ZW58MXx8fHwxNzc0MTEwMTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1646770437916-00a82f7f1d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwc2hpbW1lciUyMGdsaXR0ZXIlMjBwb3dkZXIlMjBjb3NtZXRpYyUyMHNraW58ZW58MXx8fHwxNzc0MTEwMTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1761864293840-cf73a186bff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMGdpZnQlMjBib3glMjBuYXR1cmFsJTIwcHJvZHVjdHMlMjBzcGF8ZW58MXx8fHwxNzc0MTEwMTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1636714507452-48716cfa1818?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdG1vc3BoZXJlJTIwY2FuZGxlJTIwZGlmZnVzZXIlMjBsdXh1cnklMjBob21lJTIwc2NlbnR8ZW58MXx8fHwxNzc0MTEwMTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1649344164842-3196fd796ac0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXR1YWwlMjBjYW5kbGUlMjBsdXh1cnklMjBhcm9tYXRoZXJhcHklMjBzb3klMjB3YXh8ZW58MXx8fHwxNzc0MTEwMTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
];
const stylePresenceProducts = [
  "Parfums de peau et huiles", "Brumes corporelles et textiles", "Accessoires de style identitaire",
  "Bijoux de signature", "Foulards, voiles et finitions", "Parures corporelles discr\u00e8tes",
  "Tissus textur\u00e9s sensoriels", "Cr\u00e8mes et huiles sublimatrices", "Poudres scintillantes corps",
  "Coffrets style et senteur", "Parfums d\u2019ambiance du style", "Bougies de pr\u00e9sence et atmosph\u00e8re",
].map((name, i) => ({ name, price: ["22 000","14 500","18 000","28 500","11 000","16 500","13 000","15 500","9 500","42 000","12 000","14 000"][i] + " FCFA", image: _styleImg[i] }));

// ─── Thématiques Séduction ─────────────────────────────────────
const themes = [
  { icon: Feather, title: "Séduire par le Vêtement", subtitle: "L'art des coupes qui sculptent", desc: "L'équilibre entre ajusté et fluide, entre peau dévoilée et zones couvertes. Les coupes qui sculptent la silhouette avec subtilité, les matières qui captent la lumière et les détails qui créent un effet signature.", image: images.redDress, color: "#B86B5A", slug: "/seduction/vetement" },
  { icon: Sun, title: "Le Pouvoir de la Couleur", subtitle: "Intensifier le regard, réchauffer le teint", desc: "Rouge, bordeaux, prune, chocolat, noir profond, tons champagne ou pastels poudrés. Choisir des teintes qui intensifient le regard et créer des contrastes qui attirent l'œil au bon endroit.", image: images.burgundy, color: "#8B2252", slug: "/seduction/couleur" },
  { icon: Sparkles, title: "Beauté & Charme Naturel", subtitle: "Teint velours, glow maîtrisé", desc: "L'art d'un teint velours, d'un regard intensifié sans surcharge, d'une bouche dessinée avec élégance et d'un parfum choisi comme une signature.", image: images.glow, color: "#D4568A", slug: "/seduction/beaute" },
  { icon: Flame, title: "L'Attitude Magnétique", subtitle: "Posture, mouvement, présence", desc: "La séduction se construit dans la posture, le mouvement, la façon de regarder et d'occuper l'espace. Des rituels qui renforcent l'assurance.", image: images.posture, color: "#C9A84C", slug: "/seduction/attitude" },
  { icon: Heart, title: "Parfum & Signature", subtitle: "L'invisible qui marque les esprits", desc: "Un parfum choisi comme une empreinte personnelle. Comment sélectionner, appliquer et faire durer une fragrance qui devient votre signature.", image: images.perfume, color: "#6B4A8A", slug: "/seduction/parfum" },
  { icon: Star, title: "Toutes les Facettes", subtitle: "Minimaliste, glamour, mystérieuse, solaire", desc: "Chaque femme explore ce qui la rend unique et crée sa propre signature de charme naturel et de sophistication.", image: images.lipstick, color: "#1A1A1A", slug: "/seduction/facettes" },
];

// ─��─ Boutique Séduction — Produits personnalisables ────────────
type BoutiqueProduct = {
  id: number;
  image: string;
  name: string;
  desc: string;
  price: number;
  oldPrice?: number;
  category: string;
  badge?: string;
  colors: string[];
  sizes: string[];
  personalizable: string;
};

const boutiqueCategories = ["Tous", "Lingerie", "Soins & Beauté", "Accessoires", "Parfums", "Ambiance", "Coffrets"];

const boutiqueProducts: BoutiqueProduct[] = [
  { id: 1, image: images.lingerie, name: "Ensemble Dentelle Nuit de Soie", desc: "Bralette et shorty en dentelle de Calais, doublure soie. Initiales brodées au fil d'or.", price: 58500, oldPrice: 78000, category: "Lingerie", badge: "Best-seller", colors: ["#1A1A1A", "#8B2252", "#D4B68A", "#F5F0EB"], sizes: ["XS", "S", "M", "L", "XL"], personalizable: "Initiales brodées (3 lettres max)" },
  { id: 2, image: images.perfume, name: "Eau de Parfum « Magnétique »", desc: "Notes de jasmin, bois de santal et ambre doré. Flacon gravé à votre nom.", price: 49000, category: "Parfums", badge: "Nouveau", colors: ["#D4B68A", "#8B2252"], sizes: ["30ml", "50ml", "100ml"], personalizable: "Gravure nom sur flacon" },
  { id: 3, image: images.jewelry, name: "Chaîne de Corps Akua", desc: "Chaîne dorée à l'or fin 18K, pendentif personnalisable avec votre signe astrologique.", price: 42500, oldPrice: 55500, category: "Accessoires", colors: ["#D4B68A", "#C0C0C0", "#B86B5A"], sizes: ["Unique"], personalizable: "Choix du signe astrologique" },
  { id: 4, image: images.lipstickProduct, name: "Rouge à Lèvres « Éclat »", desc: "Formule hydratante longue tenue, pigments naturels. Tube gravé avec message personnel.", price: 22500, category: "Soins & Beauté", colors: ["#8B2252", "#B86B5A", "#D4568A", "#6B2222", "#CC6666"], sizes: ["3.5g"], personalizable: "Message gravé sur le tube" },
  { id: 5, image: images.robe, name: "Kimono Satin « Déesse »", desc: "Kimono long en satin de soie, monogramme brodé main. Livré dans un coffret cadeau.", price: 78500, oldPrice: 101500, category: "Lingerie", badge: "Premium", colors: ["#1A1A1A", "#8B2252", "#D4B68A", "#2F4F4F"], sizes: ["S/M", "L/XL"], personalizable: "Monogramme brodé (initiales)" },
  { id: 6, image: images.candle, name: "Bougie « Nuit Envoûtante »", desc: "Cire de soja naturelle, mèche en coton, parfum ylang-ylang et vanille. Étiquette personnalisée.", price: 27500, category: "Ambiance", colors: ["#1A1A1A", "#F5F0EB", "#D4568A"], sizes: ["180g", "350g"], personalizable: "Étiquette avec votre message" },
  { id: 7, image: images.oil, name: "Huile Précieuse Corps & Cheveux", desc: "Blend d'huiles d'argan, baobab et monoï. Flacon doseur avec gravure personnalisée.", price: 31500, category: "Soins & Beauté", badge: "Bio", colors: ["#D4B68A"], sizes: ["50ml", "100ml"], personalizable: "Gravure sur flacon" },
  { id: 8, image: images.serum, name: "Coffret \u00ab Rituel S\u00e9duction \u00bb", desc: "S\u00e9rum \u00e9clat + huile corps + brume parfum\u00e9e + bougie. Coffret personnalis\u00e9 avec nom et message.", price: 104000, oldPrice: 130500, category: "Coffrets", badge: "Exclusif", colors: ["#D4B68A", "#D4568A"], sizes: ["Unique"], personalizable: "Coffret grav\u00e9 + carte manuscrite" },
  // Ligne Mode & Silhouette
  { id: 9, image: "https://images.unsplash.com/photo-1712917772352-4c87bfa67317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRyYXBlZCUyMGRyZXNzJTIwc2lsaG91ZXR0ZSUyMGV2ZW5pbmclMjBlbGVnYW50fGVufDF8fHx8MTc3Mzc5NTYxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Robe portefeuille \u00ab Aura \u00bb", desc: "Cr\u00eape fluide, d\u00e9collet\u00e9 cache-c\u0153ur, ceinture \u00e0 nouer. La coupe qui valorise toutes les silhouettes.", price: 45500, category: "Accessoires", badge: "Nouveau", colors: ["#1A1A1A", "#8B2252", "#D4B68A"], sizes: ["S", "M", "L", "XL"], personalizable: "Choix de longueur (midi/maxi)" },
  { id: 10, image: "https://images.unsplash.com/photo-1747933511314-89a57031d5e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYm9keSUyMGNoYWluJTIwbWluaW1hbGlzdCUyMGpld2VscnklMjBhY2Nlc3Nvcnl8ZW58MXx8fHwxNzczNzk1NjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Bagues empilables \u00ab \u00c9clat \u00bb", desc: "Set de 5 bagues fines en plaqu\u00e9 or, diff\u00e9rentes \u00e9paisseurs. Style minimaliste chic.", price: 18500, category: "Accessoires", colors: ["#D4B68A", "#C0C0C0"], sizes: ["S (48-52)", "M (53-56)", "L (57-60)"], personalizable: "Gravure int\u00e9rieure (6 lettres max)" },
  // Ligne Beaut\u00e9 S\u00e9duction
  { id: 11, image: "https://images.unsplash.com/photo-1590156352673-988f4503c7e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBwYWxldHRlJTIwYnJ1c2glMjBiZWF1dHklMjBjb3NtZXRpY3MlMjBsdXhlfGVufDF8fHx8MTc3Mzc5NTYyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Palette Regard \u00ab Signature \u00bb", desc: "12 teintes chaudes : bronze, cuivre, prune, or. Fards poudre et cr\u00e8me. Miroir int\u00e9gr\u00e9.", price: 34500, category: "Soins & Beaut\u00e9", badge: "Best-seller", colors: ["#D4B68A"], sizes: ["Unique"], personalizable: "Gravure sur bo\u00eetier" },
  { id: 12, image: "https://images.unsplash.com/photo-1654374504608-67c4cfe65fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudWRlJTIwbGlwJTIwZ2xvc3MlMjBjb3NtZXRpY3MlMjBiZWF1dHklMjBjbG9zZXVwfGVufDF8fHx8MTc3Mzc5ODAwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Gloss \u00ab Confident \u00bb", desc: "Gloss non collant, effet repulpant, fini miroir. Enrichi en acide hyaluronique.", price: 14500, category: "Soins & Beaut\u00e9", colors: ["#D4568A", "#B86B5A", "#CC6666", "#F5E6D0"], sizes: ["6ml"], personalizable: "Initiales grav\u00e9es" },
  // Ligne Cheveux & Finition
  { id: 13, image: "https://images.unsplash.com/photo-1773078280369-e9d39ac03209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHRvb2xzJTIwYnJ1c2glMjBzZXJ1bSUyMHNoaW5lfGVufDF8fHx8MTc3Mzc5NTYyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Kit Cheveux \u00ab Finition Parfaite \u00bb", desc: "Huile l\u00e9g\u00e8re + spray brillance + brosse de coiffage + 3 pinces chic dor\u00e9es. Rendu soign\u00e9 express.", price: 28500, oldPrice: 36000, category: "Soins & Beaut\u00e9", badge: "Coffret", colors: ["#D4B68A"], sizes: ["Unique"], personalizable: "Gravure sur brosse" },
  // Lingerie Confiance
  { id: 14, image: "https://images.unsplash.com/photo-1646932520067-81bdc09af07a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGFwZXdlYXIlMjBib2R5c3VpdCUyMHNlYW1sZXNzJTIwbGluZ2VyaWUlMjBuZXV0cmFsfGVufDF8fHx8MTc3Mzc5ODAwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Body Gainant \u00ab Silhouette \u00bb", desc: "Microfibre seconde peau, maintien l\u00e9ger, invisible sous les v\u00eatements. Bretelles amovibles.", price: 22500, category: "Lingerie", colors: ["#F5F0EB", "#1A1A1A", "#D4568A"], sizes: ["S", "M", "L", "XL", "XXL"], personalizable: "Choix de maintien (l\u00e9ger/ferme)" },
  { id: 15, image: "https://images.unsplash.com/photo-1642761491136-7dd93cb8810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwbmlnaHRnb3duJTIwbGFjZSUyMHNhdGluJTIwc2xlZXB3ZWFyJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzM3OTgwMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", name: "Nuisette \u00ab Nuit de Satin \u00bb", desc: "Satin fluide, dentelle fine aux ourlets, dos travaill\u00e9. Livr\u00e9e dans pochette satin\u00e9e.", price: 38500, category: "Lingerie", badge: "Premium", colors: ["#1A1A1A", "#8B2252", "#2F4F4F", "#D4B68A"], sizes: ["S", "M", "L"], personalizable: "Initiales brod\u00e9es au col" },
];

// ─── Blog & Articles ──────────────────────────────────────────
const blogPosts = [
  { id: 1, image: images.redDress, cat: "STYLE", title: "Les 5 coupes qui sculptent la silhouette sans surjouer", excerpt: "Robe portefeuille, pantalon taille haute, blazer ajusté… Les pièces clés qui valorisent chaque morphologie avec une élégance naturelle.", readTime: "7 min", date: "16 Mars 2026", likes: 234, comments: 18, views: 3420 },
  { id: 2, image: images.glow, cat: "BEAUTÉ", title: "Routine glow : le teint velours en 5 étapes", excerpt: "Un rendu lumineux, net et irrésistible. De la préparation de la peau au maquillage final, chaque geste compte pour un effet « peau parfaite ».", readTime: "6 min", date: "14 Mars 2026", likes: 189, comments: 24, views: 2870 },
  { id: 3, image: images.burgundy, cat: "COULEUR", title: "Bordeaux, prune, chocolat : les teintes de la séduction", excerpt: "Comment choisir et placer les couleurs chaudes qui intensifient le regard et réchauffent le teint pour un effet de présence immédiat.", readTime: "5 min", date: "13 Mars 2026", likes: 156, comments: 12, views: 2150 },
  { id: 4, image: images.posture, cat: "ATTITUDE", title: "L'assurance comme accessoire ultime", excerpt: "La posture, le mouvement, la façon d'occuper l'espace. Des habitudes simples qui transforment l'allure et renforcent la confiance.", readTime: "8 min", date: "12 Mars 2026", likes: 312, comments: 42, views: 5100 },
  { id: 5, image: images.perfume, cat: "PARFUM", title: "Choisir sa signature olfactive : guide complet", excerpt: "Notes de tête, de cœur, de fond. Comment trouver le parfum qui vous correspond et le porter comme une empreinte personnelle.", readTime: "6 min", date: "11 Mars 2026", likes: 198, comments: 15, views: 2680 },
  { id: 6, image: images.lipstick, cat: "MAQUILLAGE", title: "La bouche parfaite : rouge, nude ou glossy ?", excerpt: "L'art de dessiner les lèvres avec élégance selon l'occasion, le teint et l'effet recherché.", readTime: "5 min", date: "10 Mars 2026", likes: 167, comments: 21, views: 2340 },
  { id: 7, image: images.mirror, cat: "CONFIANCE", title: "Se reconnecter à sa féminité après une rupture", excerpt: "Un parcours en 7 étapes pour retrouver son éclat, sa confiance et l'envie de se sentir magnétique à nouveau.", readTime: "10 min", date: "9 Mars 2026", likes: 445, comments: 67, views: 7800 },
  { id: 8, image: images.dateNight, cat: "LOOK", title: "Le look parfait pour un premier rendez-vous", excerpt: "Ni trop, ni trop peu. L'art de choisir la bonne tenue qui dit « je suis moi » avec charme et assurance.", readTime: "6 min", date: "8 Mars 2026", likes: 278, comments: 33, views: 4200 },
  { id: 9, image: images.wellness, cat: "BIEN-ÊTRE", title: "Rituels matinaux pour une énergie magnétique", excerpt: "Méditation, skincare, mouvement : les habitudes qui installent la confiance dès le réveil.", readTime: "7 min", date: "7 Mars 2026", likes: 201, comments: 19, views: 3100 },
];

// ─── Astuces & Conseils ───────────────────────────────────────
const astucesCategories = ["Toutes", "Style", "Beauté", "Attitude", "Soins", "Parfum"];

const astuces = [
  { id: 1, cat: "Style", icon: "style", title: "La règle du tiers", text: "Pour une silhouette harmonieuse, divisez visuellement votre corps en tiers. Une pièce ajustée en haut + une pièce fluide en bas (ou inversement) crée un équilibre naturellement séduisant.", level: "Débutant" },
  { id: 2, cat: "Beauté", icon: "beaute", title: "Le rouge à lèvres qui change tout", text: "Appliquez votre rouge après avoir dessiné le contour avec un crayon nude. Tapotez le centre avec un ton légèrement plus clair pour un effet 3D irrésistible.", level: "Intermédiaire" },
  { id: 3, cat: "Attitude", icon: "attitude", title: "La posture de la reine", text: "Imaginez un fil invisible au sommet de votre tête qui vous tire vers le haut. Épaules basses et détendues, menton parallèle au sol. Cette posture change immédiatement l'impression que vous dégagez.", level: "Débutant" },
  { id: 4, cat: "Parfum", icon: "parfum", title: "Les points de pulsation", text: "Appliquez votre parfum sur les poignets, le cou, derrière les oreilles et à l'intérieur des coudes. La chaleur corporelle diffuse naturellement les notes tout au long de la journée.", level: "Débutant" },
  { id: 5, cat: "Soins", icon: "soins", title: "Le layering pour une peau lumineuse", text: "Sérum vitamine C → crème hydratante → SPF le matin. Sérum rétinol → huile nourrissante le soir. En 2 semaines, votre teint gagne en luminosité naturelle.", level: "Avancé" },
  { id: 6, cat: "Style", icon: "style", title: "Le pouvoir du noir profond", text: "Un total look noir n'est jamais ennuyeux quand on joue avec les textures : cuir mat, satin brillant, laine côtelée. Le contraste des matières crée la richesse visuelle.", level: "Intermédiaire" },
  { id: 7, cat: "Beauté", icon: "beaute", title: "L'highlighter stratégique", text: "Appliquez une touche d'highlighter sur les pommettes, l'arc de Cupidon et le coin interne des yeux. Ces trois points suffisent pour un effet lumineux sans surcharge.", level: "Débutant" },
  { id: 8, cat: "Attitude", icon: "attitude", title: "Le contact visuel magnétique", text: "Regardez les gens dans les yeux 3 secondes, souriez légèrement, puis détournez le regard vers le bas. Ce micro-geste crée une connexion immédiate et mémorable.", level: "Intermédiaire" },
  { id: 9, cat: "Soins", icon: "soins", title: "L'eau de rose express", text: "Gardez un spray d'eau de rose au réfrigérateur. Quelques pulsations sur le visage en milieu de journée réveillent l'éclat, fixent le maquillage et apportent une fraîcheur immédiate.", level: "Débutant" },
  { id: 10, cat: "Style", icon: "style", title: "La chaussure comme statement", text: "Un look simple prend une dimension nouvelle avec la bonne chaussure : une mule à talon sculptural, une sandale dorée ou un escarpin en velours transforment le basique en extraordinaire.", level: "Intermédiaire" },
  { id: 11, cat: "Parfum", icon: "parfum", title: "Parfumer ses vêtements", text: "Vaporisez votre parfum à 30 cm de distance sur vos vêtements (pas directement sur la soie). Le tissu retient les notes de fond plus longtemps que la peau.", level: "Avancé" },
  { id: 12, cat: "Beauté", icon: "beaute", title: "Le regard charbonneux soft", text: "Estompez un crayon khôl marron foncé le long des cils, puis fondez avec un pinceau. Résultat : un regard intense et velouté, bien plus subtil qu'un smoky eye classique.", level: "Intermédiaire" },
];

// ─── Occasions ─────────────────────────────────────────────────
const occasions = [
  { label: "Rendez-vous", icon: Flower2, desc: "Looks qui allient élégance et caractère pour une première impression mémorable" },
  { label: "Soirée habillée", icon: Wine, desc: "Pièces statement, matières nobles et détails lumineux pour briller en toute occasion" },
  { label: "Quotidien magnétique", icon: Zap, desc: "Touche plus affirmée dans un look du quotidien, au travail comme en sortie" },
  { label: "Reprise en main", icon: Sparkles, desc: "Se reconnecter à sa féminité après une période de transition, retrouver son éclat" },
];

// ─── Rencontres ��───────────────────────────────────────────────
const rencontreImages = {
  dinner: "https://images.unsplash.com/photo-1731156668887-55909f832904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwcm9tYW50aWMlMjBkaW5uZXIlMjBkYXRlJTIwcmVzdGF1cmFudCUyMGVsZWdhbnR8ZW58MXx8fHwxNzczODI3Njc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  walk: "https://images.unsplash.com/photo-1705686568593-e2493c288a49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwd2Fsa2luZyUyMGNpdHklMjBzdW5zZXQlMjByb21hbnRpYyUyMHN0cm9sbHxlbnwxfHx8fDE3NzM4Mjc2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cafe: "https://images.unsplash.com/photo-1758525225816-8dd1901ef6ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwbGF1Z2hpbmclMjBjYWZlJTIwZHJpbmtzJTIwY29udmVyc2F0aW9uJTIwZGF0ZXxlbnwxfHx8fDE3NzM4Mjc2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  social: "https://images.unsplash.com/photo-1655028065229-d39b85cba6e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc3BlZWQlMjBkYXRpbmclMjBldmVudCUyMHNvY2lhbCUyMG1lZXRpbmclMjBmcmllbmRzfGVufDF8fHx8MTc3MzgyNzY3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dance: "https://images.unsplash.com/photo-1660528682209-cf7d403c2613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwZGFuY2luZyUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBqb3klMjBjb25uZWN0aW9ufGVufDF8fHx8MTc3MzgyNzY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  selfie: "https://images.unsplash.com/photo-1680878898191-7c8a1e3b8180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjb25maWRlbnQlMjBkYXRpbmclMjBhcHAlMjBwaG9uZSUyMHNlbGZpZSUyMG1vZGVybnxlbnwxfHx8fDE3NzM4Mjc2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

const rencontreTypes = [
  { icon: Coffee, title: "Coffee Date", desc: "Un premier rendez-vous d\u00e9contract\u00e9 dans un cadre chaleureux. Id\u00e9al pour briser la glace avec l\u00e9g\u00e8ret\u00e9.", image: rencontreImages.cafe, tips: ["Tenue casual-chic", "Arriver 5 minutes en avance", "Poser des questions ouvertes"], color: "#B86B5A" },
  { icon: Utensils, title: "D\u00eener Romantique", desc: "Un restaurant intimiste, une table bien choisie, un menu raffin\u00e9. Le classique ind\u00e9modable de la s\u00e9duction.", image: rencontreImages.dinner, tips: ["Robe ou tenue habill\u00e9e", "Choisir un lieu calme", "\u00c9viter le t\u00e9l\u00e9phone"], color: "#8B2252" },
  { icon: MapPin, title: "Balade en Ville", desc: "Explorer un quartier, d\u00e9couvrir des lieux insolites, marcher c\u00f4te \u00e0 c\u00f4te. La rencontre au rythme de vos pas.", image: rencontreImages.walk, tips: ["Chaussures confortables chic", "Pr\u00e9voir un plan B en cas de pluie", "Laisser place \u00e0 l'improvisation"], color: "#10B981" },
  { icon: Users, title: "Speed Dating IPPOO", desc: "Nos soir\u00e9es exclusives de rencontres organis\u00e9es dans des lieux \u00e9l\u00e9gants. 7 minutes pour charmer.", image: rencontreImages.social, tips: ["Pr\u00e9parer un pitch personnel", "Sourire et contact visuel", "\u00catre authentique"], color: "#D4568A" },
  { icon: Music, title: "Soir\u00e9e Dansante", desc: "La musique rapproche les corps et les \u00e2mes. Afrobeats, salsa, kizomba : danser est une d\u00e9claration.", image: rencontreImages.dance, tips: ["Tenue qui permet de bouger", "Oser inviter", "Profiter du moment"], color: "#C9A84C" },
  { icon: Star, title: "Profil & Pr\u00e9sentation", desc: "Cr\u00e9er un profil de rencontre authentique et captivant. Photos, bio, premi\u00e8re approche : tout compte.", image: rencontreImages.selfie, tips: ["Photos naturelles et r\u00e9centes", "Bio courte et percutante", "Montrer sa personnalit\u00e9"], color: "#0066FF" },
];

const rencontreEvents = [
  { title: "Soir\u00e9e IPPOO Connections \u2014 Dakar", date: "29 Mars 2026", lieu: "Le Ngor Terrace, Dakar", places: 40, prix: "15 000 FCFA", status: "Inscriptions ouvertes" },
  { title: "Speed Dating \u00c9l\u00e9gant \u2014 Abidjan", date: "5 Avril 2026", lieu: "H\u00f4tel Ivoire, Cocody", places: 30, prix: "12 000 FCFA", status: "Inscriptions ouvertes" },
  { title: "Brunch & Rencontres \u2014 Lagos", date: "12 Avril 2026", lieu: "The Wheatbaker, Ikoyi", places: 50, prix: "18 000 FCFA", status: "Bient\u00f4t" },
  { title: "Soir\u00e9e Kizomba \u2014 Douala", date: "19 Avril 2026", lieu: "Le Marin Bleu Lounge", places: 60, prix: "10 000 FCFA", status: "Bient\u00f4t" },
];

// ─── Quick Tips ────────────────────────────────────────────────
const quickTips = [
  { Icon: Palette, text: "Un rouge à lèvres bien choisi peut transformer un look entier en deux secondes" },
  { Icon: Sparkles, text: "La lumière du teint se crée avec le soin, pas seulement avec le maquillage" },
  { Icon: Heart, text: "Le noir profond reste la teinte la plus universellement séduisante" },
  { Icon: Flower2, text: "La confiance en soi est le premier vêtement que l'on porte" },
  { Icon: Feather, text: "Un parfum se dépose sur les points de chaleur : poignets, cou, derrière les oreilles" },
  { Icon: Flame, text: "L'équilibre ajusté/fluide est la clé d'une silhouette sensuelle et raffinée" },
];

// ═════════════════════════════════════════════════════��═════════
export function Seduction() {
  const [activeTheme, setActiveTheme] = React.useState(0);
  // Boutique
  const [boutiqueFilter, setBoutiqueFilter] = React.useState("Tous");
  const [selectedProduct, setSelectedProduct] = React.useState<BoutiqueProduct | null>(null);
  const [selectedColor, setSelectedColor] = React.useState(0);
  const [selectedSize, setSelectedSize] = React.useState(0);
  const [personalization, setPersonalization] = React.useState("");
  const [qty, setQty] = React.useState(1);
  const [addedToCart, setAddedToCart] = React.useState<number | null>(null);
  // Blog
  const [blogView, setBlogView] = React.useState<"grid" | "list">("grid");
  const [savedPosts, setSavedPosts] = React.useState<number[]>([]);
  // Astuces
  const [astuceCat, setAstuceCat] = React.useState("Toutes");
  const [expandedAstuce, setExpandedAstuce] = React.useState<number | null>(null);

  const filteredProducts = boutiqueFilter === "Tous"
    ? boutiqueProducts
    : boutiqueProducts.filter((p) => p.category === boutiqueFilter);

  const filteredAstuces = astuceCat === "Toutes"
    ? astuces
    : astuces.filter((a) => a.cat === astuceCat);

  const handleAddToCart = (productId: number) => {
    setAddedToCart(productId);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const toggleSave = (id: number) => {
    setSavedPosts((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <EditableSection pageId="seduction" slotId="hero" />
      {/* ═══ Hero ═══════════════���═══════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ minHeight: "70vh" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src={images.hero} alt="Séduction IPPOO FASHION" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-8 flex flex-col justify-end pb-16 lg:pb-20" style={{ minHeight: "70vh" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Heart size={14} className="text-[#D4568A]" />
              <span className="text-white/70 uppercase tracking-[0.2em]" style={{ fontSize: "11px", fontWeight: 700 }}>Rubrique Séduction</span>
            </div>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              L'art d'attirer,<br />de captiver,<br />de <span className="text-[#D4568A]">marquer les esprits</span>
            </h1>
            <p className="text-white/70 max-w-lg mb-8" style={{ fontSize: "15px", lineHeight: 1.7 }}>
              La séduction se pense comme une présence, une manière d'habiter son corps et de raconter une intention, avec élégance, conscience et confiance en soi.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#boutique" className="inline-flex items-center gap-2 bg-[#D4568A] text-white px-6 py-3 hover:bg-[#B8426E] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                <ShoppingBag size={13} /> Boutique Séduction
              </a>
              <a href="#blog" className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                <BookOpen size={13} /> Blog & Articles
              </a>
              <a href="#rencontres" className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                <Users size={13} /> Rencontres
              </a>
              <a href="#astuces" className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 hover:bg-white/10 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                <Lightbulb size={13} /> Astuces
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ Introduction ═════════════════════��════════════════ */}
      <section className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[900px] mx-auto px-5 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Heart size={24} className="text-[#D4568A] mx-auto mb-4" />
            <h2 className="text-[#1A1A1A] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>
              Une approche élégante et consciente
            </h2>
            <p className="text-[#6B6355]" style={{ fontSize: "15px", lineHeight: 1.9 }}>
              Chez IPPOO FASHION, la séduction n'est pas un jeu de surface. C'est un état intérieur qui se traduit à l'extérieur, à travers le vêtement, la couleur, la beauté et l'attitude. Que ce soit pour un rendez-vous, une soirée, une reprise en main, ou simplement l'envie de se sentir magnétique au quotidien, cette rubrique vous guide vers une présence naturelle, sophistiquée et profondément confiante.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══ Thématiques ═══════════════════════════════════════ */}
      <section id="themes" className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4568A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Les piliers</span>
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>Les 6 dimensions de la séduction</h2>
          </div>
          {/* Desktop tabs */}
          <div className="hidden lg:grid grid-cols-12 gap-8">
            <div className="col-span-4 space-y-2">
              {themes.map((t, i) => {
                const Icon = t.icon;
                return (
                  <button key={i} onClick={() => setActiveTheme(i)} className={`w-full text-left p-4 border transition-all duration-300 ${activeTheme === i ? "border-[#D4568A] bg-[#FDF2F8]" : "border-transparent hover:bg-[#FAF8F5]"}`}>
                    <div className="flex items-center gap-3 mb-1">
                      <Icon size={18} style={{ color: t.color }} />
                      <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{t.title}</span>
                    </div>
                    <p className="text-[#6B6355] m-0 pl-[30px]" style={{ fontSize: "12px" }}>{t.subtitle}</p>
                  </button>
                );
              })}
            </div>
            <div className="col-span-8">
              <motion.div key={activeTheme} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="relative h-full min-h-[400px] overflow-hidden">
                <ImageWithFallback src={themes[activeTheme].image} alt={themes[activeTheme].title} className="w-full h-full object-cover absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-white mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>{themes[activeTheme].title}</h3>
                  <p className="text-white/80 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.8 }}>{themes[activeTheme].desc}</p>
                  <Link to={themes[activeTheme].slug} className="inline-flex items-center gap-2 mt-4 bg-white/15 backdrop-blur-sm text-white px-5 py-2.5 hover:bg-white/25 transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                    <ArrowRight size={12} /> Explorer cette dimension
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
          {/* Mobile cards */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
            {themes.map((t, i) => {
              const Icon = t.icon;
              return (
                <Link to={t.slug} key={i}>
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="relative overflow-hidden group" style={{ minHeight: "220px" }}>
                    <ImageWithFallback src={t.image} alt={t.title} className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex items-center gap-2 mb-2"><Icon size={16} style={{ color: t.color }} className="drop-shadow" /><span className="text-white" style={{ fontSize: "13px", fontWeight: 700 }}>{t.title}</span></div>
                      <p className="text-white/70 m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>{t.subtitle}</p>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════��═══════════════════════════════
           BOUTIQUE SÉDUCTION · Articles personnalisés
         ═══════════════════════════════════════════════════════ */}
      <section id="boutique" className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <ShoppingBag size={16} className="text-[#D4568A]" />
              <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "11px", fontWeight: 700 }}>Boutique Séduction</span>
            </div>
            <h2 className="text-[#1A1A1A] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>
              Articles personnalisés pour vous
            </h2>
            <p className="text-[#6B6355] max-w-[600px] mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Lingerie, parfums, soins, accessoires et coffrets : chaque pièce peut être gravée, brodée ou personnalisée pour devenir unique.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {boutiqueCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setBoutiqueFilter(cat)}
                className={`px-4 py-2 border transition-all uppercase tracking-[0.08em] ${
                  boutiqueFilter === cat
                    ? "bg-[#D4568A] text-white border-[#D4568A]"
                    : "bg-white text-[#6B6355] border-black/10 hover:border-[#D4568A]/40"
                }`}
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-white border border-black/5 group cursor-pointer hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow"
                onClick={() => { setSelectedProduct(p); setSelectedColor(0); setSelectedSize(0); setPersonalization(""); setQty(1); }}
              >
                <div className="relative overflow-hidden" style={{ height: "220px" }}>
                  <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {p.badge && (
                    <span className="absolute top-3 left-3 bg-[#D4568A] text-white px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{p.badge}</span>
                  )}
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#6B6355] px-2 py-1 uppercase tracking-[0.08em]" style={{ fontSize: "8px", fontWeight: 700 }}>{p.category}</span>
                </div>
                <div className="p-4">
                  <h4 className="text-[#1A1A1A] mb-1 group-hover:text-[#D4568A] transition-colors" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{p.name}</h4>
                  <p className="text-[#6B6355] mb-3 m-0" style={{ fontSize: "12px", lineHeight: 1.5 }}>{p.desc.slice(0, 80)}…</p>
                  <div className="flex items-center gap-1.5 mb-3">
                    {p.colors.slice(0, 4).map((c, ci) => (
                      <span key={ci} className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: c }} />
                    ))}
                    {p.colors.length > 4 && <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>+{p.colors.length - 4}</span>}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[#D4568A]" style={{ fontSize: "18px", fontWeight: 700 }}>{p.price.toLocaleString("fr-FR")} FCFA</span>
                    {p.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "13px" }}>{p.oldPrice.toLocaleString("fr-FR")} FCFA</span>}
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-[#6B6355]" style={{ fontSize: "10px" }}>
                    <Gift size={10} /> <span>{p.personalizable}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Product Detail Modal ─────────────────────────────── */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-4 sm:inset-8 lg:inset-x-[15%] lg:inset-y-[8%] z-[90] bg-white overflow-y-auto shadow-2xl"
            >
              <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-black/5 hover:bg-black/10 transition-colors" style={{ fontSize: "18px" }}>×</button>
              <div className="grid grid-cols-1 lg:grid-cols-2 min-h-full">
                {/* Image */}
                <div className="relative" style={{ minHeight: "300px" }}>
                  <ImageWithFallback src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover absolute inset-0" />
                  {selectedProduct.badge && (
                    <span className="absolute top-4 left-4 bg-[#D4568A] text-white px-4 py-1.5 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>{selectedProduct.badge}</span>
                  )}
                </div>
                {/* Details */}
                <div className="p-6 lg:p-10 flex flex-col">
                  <span className="text-[#D4568A] uppercase tracking-[0.15em] mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>{selectedProduct.category}</span>
                  <h2 className="text-[#1A1A1A] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", lineHeight: 1.2 }}>{selectedProduct.name}</h2>
                  <p className="text-[#6B6355] mb-5" style={{ fontSize: "14px", lineHeight: 1.7 }}>{selectedProduct.desc}</p>

                  {/* Price */}
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-[#D4568A]" style={{ fontSize: "28px", fontWeight: 700 }}>{selectedProduct.price.toLocaleString("fr-FR")} FCFA</span>
                    {selectedProduct.oldPrice && <span className="text-[#6B6355] line-through" style={{ fontSize: "16px" }}>{selectedProduct.oldPrice.toLocaleString("fr-FR")} FCFA</span>}
                    {selectedProduct.oldPrice && (
                      <span className="bg-[#D4568A]/10 text-[#D4568A] px-2 py-0.5" style={{ fontSize: "11px", fontWeight: 700 }}>
                        -{Math.round(((selectedProduct.oldPrice - selectedProduct.price) / selectedProduct.oldPrice) * 100)}%
                      </span>
                    )}
                  </div>

                  {/* Colors */}
                  <div className="mb-5">
                    <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>Couleur</span>
                    <div className="flex gap-2">
                      {selectedProduct.colors.map((c, ci) => (
                        <button key={ci} onClick={() => setSelectedColor(ci)} className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === ci ? "border-[#D4568A] scale-110" : "border-black/10"}`} style={{ backgroundColor: c }} />
                      ))}
                    </div>
                  </div>

                  {/* Sizes */}
                  <div className="mb-5">
                    <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>Taille / Format</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((s, si) => (
                        <button key={si} onClick={() => setSelectedSize(si)} className={`px-4 py-2 border transition-all ${selectedSize === si ? "border-[#D4568A] bg-[#FDF2F8] text-[#D4568A]" : "border-black/10 text-[#6B6355] hover:border-[#D4568A]/40"}`} style={{ fontSize: "12px", fontWeight: 600 }}>{s}</button>
                      ))}
                    </div>
                  </div>

                  {/* Personalization */}
                  <div className="mb-5">
                    <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>
                      <Gift size={12} className="inline mr-1 text-[#D4568A]" /> Personnalisation
                    </span>
                    <p className="text-[#6B6355] mb-2 m-0" style={{ fontSize: "11px" }}>{selectedProduct.personalizable}</p>
                    <input
                      type="text"
                      value={personalization}
                      onChange={(e) => setPersonalization(e.target.value)}
                      placeholder="Votre texte personnalisé..."
                      className="w-full border border-black/10 px-4 py-3 outline-none focus:border-[#D4568A] transition-colors text-[#1A1A1A]"
                      style={{ fontSize: "14px" }}
                    />
                  </div>

                  {/* Quantity */}
                  <div className="mb-6">
                    <span className="text-[#1A1A1A] block mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>Quantité</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 border border-black/10 flex items-center justify-center hover:border-[#D4568A] transition-colors"><Minus size={14} /></button>
                      <span className="w-10 text-center" style={{ fontSize: "16px", fontWeight: 700 }}>{qty}</span>
                      <button onClick={() => setQty(qty + 1)} className="w-9 h-9 border border-black/10 flex items-center justify-center hover:border-[#D4568A] transition-colors"><Plus size={14} /></button>
                    </div>
                  </div>

                  {/* Total + Add to cart */}
                  <div className="mt-auto pt-4 border-t border-black/5">
                    <div className="flex items-baseline justify-between mb-4">
                      <span className="text-[#6B6355]" style={{ fontSize: "13px" }}>Total</span>
                      <span className="text-[#1A1A1A]" style={{ fontSize: "24px", fontWeight: 700 }}>{(selectedProduct.price * qty).toLocaleString("fr-FR")} FCFA</span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(selectedProduct.id)}
                      className={`w-full py-4 uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 ${
                        addedToCart === selectedProduct.id
                          ? "bg-green-600 text-white"
                          : "bg-[#D4568A] text-white hover:bg-[#B8426E]"
                      }`}
                      style={{ fontSize: "12px", fontWeight: 700 }}
                    >
                      {addedToCart === selectedProduct.id ? (
                        <><Check size={16} /> Ajouté au panier !</>
                      ) : (
                        <><ShoppingBag size={16} /> Ajouter au panier</>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ═══ Occasions ═════════════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#D4568A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>Adaptée à chaque moment</span>
            <h2 className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 34px)" }}>Séduire selon l'occasion</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {occasions.map((o, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="border border-white/10 p-6 hover:border-[#D4568A]/40 transition-colors">
                <o.icon size={28} className="text-[#D4568A] mb-3" />
                <h3 className="text-white mb-2" style={{ fontSize: "16px", fontWeight: 700 }}>{o.label}</h3>
                <p className="text-white/50 m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{o.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ RENCONTRES ════════════════════════════════════════ */}
      <section id="rencontres" className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Heart size={16} className="text-[#D4568A]" />
              <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "11px", fontWeight: 700 }}>Rencontres</span>
            </div>
            <h2 className="text-[#1A1A1A] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>
              L'art de la rencontre
            </h2>
            <p className="text-[#6B6355] max-w-[600px] mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              {"Id\u00e9es de rendez-vous, \u00e9v\u00e9nements exclusifs, conseils pour cr\u00e9er une connexion authentique. Parce que la s\u00e9duction commence par le courage de se rencontrer."}
            </p>
          </div>

          {/* Types de rencontres */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {rencontreTypes.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group bg-white border border-black/5 overflow-hidden hover:shadow-lg transition-all">
                <div className="relative overflow-hidden" style={{ height: "200px" }}>
                  <ImageWithFallback src={r.image} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: r.color }}>
                    <r.icon size={18} className="text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-[#1A1A1A] m-0 mb-2 group-hover:text-[#D4568A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{r.title}</h3>
                  <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.6 }}>{r.desc}</p>
                  <div className="space-y-1.5">
                    {r.tips.map((tip, ti) => (
                      <div key={ti} className="flex items-start gap-2">
                        <Check size={12} className="text-[#D4568A] mt-0.5 shrink-0" />
                        <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* \u00c9v\u00e9nements Rencontres */}
          <div className="bg-[#1A1A1A] p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-6">
              <Calendar size={20} className="text-[#D4568A]" />
              <h3 className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px" }}>
                {"\u00c9v\u00e9nements IPPOO Rencontres"}
              </h3>
            </div>
            <p className="text-white/50 mb-8 max-w-xl" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              {"Des soir\u00e9es organis\u00e9es dans des lieux \u00e9l\u00e9gants \u00e0 travers l'Afrique. Ambiance raffin\u00e9e, dress code chic, rencontres authentiques."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rencontreEvents.map((e, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="border border-white/10 p-5 hover:border-[#D4568A]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 uppercase tracking-[0.1em] ${e.status === "Inscriptions ouvertes" ? "bg-[#10B981] text-white" : "bg-white/10 text-white/60"}`} style={{ fontSize: "8px", fontWeight: 700 }}>{e.status}</span>
                  </div>
                  <h4 className="text-white m-0 mb-2" style={{ fontSize: "15px", fontWeight: 700 }}>{e.title}</h4>
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center gap-2 text-white/50" style={{ fontSize: "12px" }}><Calendar size={11} /> {e.date}</div>
                    <div className="flex items-center gap-2 text-white/50" style={{ fontSize: "12px" }}><MapPin size={11} /> {e.lieu}</div>
                    <div className="flex items-center gap-2 text-white/50" style={{ fontSize: "12px" }}><Users size={11} /> {e.places} places</div>
                  </div>
                  <div className="flex items-center justify-between">
                    
                    {e.status === "Inscriptions ouvertes" && (
                      <button className="bg-[#D4568A] text-white px-4 py-2 uppercase tracking-[0.1em] hover:bg-[#B8426E] transition-colors" style={{ fontSize: "10px", fontWeight: 700 }}>
                        S'inscrire
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Conseils premier rendez-vous */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="h-[300px] lg:h-[400px] overflow-hidden">
              <ImageWithFallback src={rencontreImages.cafe} alt="Premier rendez-vous" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[#D4568A] uppercase tracking-[0.2em] block mb-3" style={{ fontSize: "10px", fontWeight: 700 }}>Guide</span>
              <h3 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: "#1A1A1A" }}>
                {"R\u00e9ussir son premier rendez-vous"}
              </h3>
              <div className="space-y-4">
                {[
                  { num: "01", title: "Choisir le bon lieu", text: "Un endroit calme o\u00f9 l'on peut se parler. Caf\u00e9, terrasse, jardin. \u00c9vitez les lieux trop bruyants ou trop intimes pour un premier rendez-vous." },
                  { num: "02", title: "La tenue juste", text: "Ni trop habill\u00e9(e), ni trop d\u00e9contract\u00e9(e). Portez ce qui vous met en confiance. La pi\u00e8ce signature : un accessoire qui dit quelque chose de vous." },
                  { num: "03", title: "\u00catre pr\u00e9sent(e)", text: "T\u00e9l\u00e9phone rang\u00e9, regard attentif, \u00e9coute active. La s\u00e9duction la plus puissante est la pr\u00e9sence totale." },
                  { num: "04", title: "Oser l'authenticit\u00e9", text: "Pas de r\u00f4le \u00e0 jouer. Partagez vos passions, posez des questions sinc\u00e8res, riez naturellement. L'authenticit\u00e9 est irr\u00e9sistible." },
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-[#D4568A] shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, opacity: 0.3 }}>{step.num}</span>
                    <div>
                      <h4 className="m-0 mb-1 text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>{step.title}</h4>
                      <p className="m-0 text-[#6B6355]" style={{ fontSize: "12px", lineHeight: 1.6 }}>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
           BLOG & ARTICLES · Section enrichie
         ═══════════════════════════════════════════════════════ */}
      <section id="blog" className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={16} className="text-[#D4568A]" />
                <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "11px", fontWeight: 700 }}>Blog & Articles</span>
              </div>
              <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>
                Lire, s'inspirer, se transformer
              </h2>
            </div>
            {/* View toggle */}
            <div className="flex items-center gap-2 bg-[#FAF8F5] p-1">
              <button onClick={() => setBlogView("grid")} className={`px-3 py-1.5 transition-all ${blogView === "grid" ? "bg-white shadow-sm text-[#D4568A]" : "text-[#6B6355]"}`} style={{ fontSize: "11px", fontWeight: 700 }}>Grille</button>
              <button onClick={() => setBlogView("list")} className={`px-3 py-1.5 transition-all ${blogView === "list" ? "bg-white shadow-sm text-[#D4568A]" : "text-[#6B6355]"}`} style={{ fontSize: "11px", fontWeight: 700 }}>Liste</button>
            </div>
          </div>

          {/* Featured article — always first */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden group cursor-pointer mb-10" style={{ minHeight: "400px" }}>
            <ImageWithFallback src={blogPosts[6].image} alt={blogPosts[6].title} className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10 max-w-2xl">
              <span className="inline-block bg-[#D4568A] text-white px-3 py-1 mb-3 uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{blogPosts[6].cat}</span>
              <h3 className="text-white mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", lineHeight: 1.2 }}>{blogPosts[6].title}</h3>
              <p className="text-white/70 mb-4" style={{ fontSize: "14px", lineHeight: 1.7 }}>{blogPosts[6].excerpt}</p>
              <div className="flex items-center gap-4 text-white/50" style={{ fontSize: "11px" }}>
                <span className="flex items-center gap-1"><Clock size={11} /> {blogPosts[6].readTime}</span>
                <span>{blogPosts[6].date}</span>
                <span className="flex items-center gap-1"><ThumbsUp size={11} /> {blogPosts[6].likes}</span>
                <span className="flex items-center gap-1"><MessageCircle size={11} /> {blogPosts[6].comments}</span>
                <span className="flex items-center gap-1"><Eye size={11} /> {(blogPosts[6].views / 1000).toFixed(1)}k</span>
              </div>
            </div>
          </motion.div>

          {/* Articles grid / list */}
          {blogView === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.filter((_, i) => i !== 6).map((post, i) => (
                <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group cursor-pointer bg-white border border-black/5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-shadow">
                  <div className="relative overflow-hidden" style={{ height: "200px" }}>
                    <ImageWithFallback src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleSave(post.id); }}
                      className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center transition-colors ${savedPosts.includes(post.id) ? "bg-[#D4568A] text-white" : "bg-white/90 text-[#6B6355] hover:text-[#D4568A]"}`}
                    >
                      <Bookmark size={14} />
                    </button>
                  </div>
                  <div className="p-5">
                    <h4 className="text-[#1A1A1A] group-hover:text-[#D4568A] transition-colors mb-2" style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.3 }}>{post.title}</h4>
                    <p className="text-[#6B6355] mb-3 m-0" style={{ fontSize: "13px", lineHeight: 1.6 }}>{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "11px" }}>
                        <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "11px" }}>
                        <span className="flex items-center gap-1"><ThumbsUp size={10} /> {post.likes}</span>
                        <span className="flex items-center gap-1"><MessageCircle size={10} /> {post.comments}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {blogPosts.filter((_, i) => i !== 6).map((post, i) => (
                <motion.div key={post.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex gap-5 group cursor-pointer bg-white border border-black/5 p-4 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-shadow">
                  <div className="w-[140px] lg:w-[200px] flex-shrink-0 overflow-hidden" style={{ height: "130px" }}>
                    <ImageWithFallback src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[#D4568A] uppercase tracking-[0.1em]" style={{ fontSize: "9px", fontWeight: 700 }}>{post.cat}</span>
                        <span className="text-[#6B6355]" style={{ fontSize: "10px" }}>• {post.date}</span>
                      </div>
                      <h4 className="text-[#1A1A1A] group-hover:text-[#D4568A] transition-colors mb-1" style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.3 }}>{post.title}</h4>
                      <p className="text-[#6B6355] m-0 hidden sm:block" style={{ fontSize: "13px", lineHeight: 1.5 }}>{post.excerpt}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-3 text-[#6B6355]" style={{ fontSize: "11px" }}>
                        <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                        <span className="flex items-center gap-1"><ThumbsUp size={10} /> {post.likes}</span>
                        <span className="flex items-center gap-1"><Eye size={10} /> {(post.views / 1000).toFixed(1)}k</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={(e) => { e.stopPropagation(); toggleSave(post.id); }} className={`p-1.5 transition-colors ${savedPosts.includes(post.id) ? "text-[#D4568A]" : "text-[#6B6355] hover:text-[#D4568A]"}`}><Bookmark size={14} /></button>
                        <button className="p-1.5 text-[#6B6355] hover:text-[#D4568A] transition-colors"><Share2 size={14} /></button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
           ASTUCES & CONSEILS
         ═══════════════════════════════════════════════════════ */}
      <section id="astuces" className="py-16 lg:py-24 bg-[#FDF2F8]">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Lightbulb size={16} className="text-[#D4568A]" />
              <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "11px", fontWeight: 700 }}>Astuces & Conseils</span>
            </div>
            <h2 className="text-[#1A1A1A] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>
              Les secrets de la séduction au quotidien
            </h2>
            <p className="text-[#6B6355] max-w-[600px] mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Des conseils pratiques, testés et approuvés, classés par catégorie et niveau pour intégrer la séduction dans chaque détail de votre vie.
            </p>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {astucesCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setAstuceCat(cat)}
                className={`px-4 py-2 border transition-all uppercase tracking-[0.08em] ${
                  astuceCat === cat
                    ? "bg-[#D4568A] text-white border-[#D4568A]"
                    : "bg-white text-[#6B6355] border-[#D4568A]/15 hover:border-[#D4568A]/40"
                }`}
                style={{ fontSize: "10px", fontWeight: 700 }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Astuces cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAstuces.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`bg-white border transition-all cursor-pointer ${
                  expandedAstuce === a.id ? "border-[#D4568A] shadow-[0_4px_20px_rgba(212,86,138,0.12)]" : "border-black/5 hover:border-[#D4568A]/30"
                }`}
                onClick={() => setExpandedAstuce(expandedAstuce === a.id ? null : a.id)}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {(() => { const Icon = seductionIconMap[a.icon] || Sparkles; return <Icon size={24} className="text-[#D4568A]" />; })()}
                      <div>
                        <span className="text-[#D4568A] uppercase tracking-[0.1em] block" style={{ fontSize: "9px", fontWeight: 700 }}>{a.cat}</span>
                        <h4 className="text-[#1A1A1A] m-0" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h4>
                      </div>
                    </div>
                    
                  </div>

                  <AnimatePresence>
                    {expandedAstuce === a.id ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[#4A4A4A] m-0 pt-2 border-t border-black/5" style={{ fontSize: "13px", lineHeight: 1.8 }}>{a.text}</p>
                      </motion.div>
                    ) : (
                      <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                        {a.text.slice(0, 80)}…
                        <span className="text-[#D4568A] ml-1" style={{ fontSize: "11px", fontWeight: 600 }}>Lire plus</span>
                      </p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ART DE VIVRE LA SÉDUCTION ═══════════��══════════════ */}
      <section className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#D4568A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "11px", fontWeight: 700 }}>{"Art de vivre"}</span>
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>
              {"La s\u00e9duction au-del\u00e0 de l'apparence"}
            </h2>
            <p className="text-[#6B6355] max-w-[700px] mx-auto" style={{ fontSize: "14px", lineHeight: 1.8 }}>
              {"La s\u00e9duction n'est pas une performance. C'est une mani\u00e8re d'exprimer l'attention, la pr\u00e9sence et l'\u00e9l\u00e9gance dans le lien. Chaque d\u00e9tail \u2014 geste, parfum, ambiance, parole \u2014 construit une exp\u00e9rience m\u00e9morable."}
            </p>
          </div>

          {/* Pr\u00e9paration personnelle */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="h-[320px] lg:h-[400px] overflow-hidden">
              <ImageWithFallback src={images.posture} alt={"Pr\u00e9paration personnelle"} className="w-full h-full object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-[#D4568A]" />
                <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Pr\u00e9paration personnelle"}</span>
              </div>
              <h3 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", color: "#1A1A1A" }}>
                {"Cr\u00e9er une coh\u00e9rence entre ce que l'on ressent et ce que l'on montre"}
              </h3>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {"Le corps parle avant m\u00eame que la bouche ne prononce un mot. Les v\u00eatements, la posture, la fa\u00e7on de marcher, de soutenir un regard et de sourire rendent une personne attirante sans qu'elle force quoi que ce soit. L'objectif n'est pas de se d\u00e9guiser ni d'imiter, mais de cr\u00e9er une impression de stabilit\u00e9 et d'assurance."}
              </p>
              <div className="space-y-2">
                {["La propret\u00e9 et le soin du corps", "La sobri\u00e9t\u00e9 dans le style", "La voix pos\u00e9e et la retenue", "La finesse plut\u00f4t que l'exc\u00e8s"].map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={12} className="text-[#D4568A] shrink-0" />
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Pr\u00e9paration dans le couple */}
          <div className="bg-white border border-black/5 p-8 lg:p-10 mb-14">
            <div className="flex items-center gap-2 mb-4">
              <Heart size={16} className="text-[#D4568A]" />
              <span className="text-[#D4568A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Pr\u00e9paration du couple"}</span>
            </div>
            <h3 className="m-0 mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>
              {"Dans un couple, la s\u00e9duction ne devrait pas dispara\u00eetre avec l'habitude"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#FAF8F5] p-5">
                <span className="text-[#B86B5A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Pour lui</span>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                  {"Le d\u00e9sir ne se r\u00e9clame pas, il se pr\u00e9pare. Cette pr\u00e9paration passe par la consid\u00e9ration, la fa\u00e7on de parler, la ponctualit\u00e9 \u00e9motionnelle et la capacit\u00e9 \u00e0 cr\u00e9er un climat o\u00f9 l'autre se sent vu(e) et respect\u00e9(e)."}
                </p>
              </div>
              <div className="bg-[#FAF8F5] p-5">
                <span className="text-[#D4568A] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>Pour elle</span>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                  {"S'appr\u00eater sans pression et sans se rendre prisonni\u00e8re d'une image. L'essentiel est de se sentir bien dans sa peau afin que le corps n'exprime pas une fatigue int\u00e9rieure qui n'a pas \u00e9t\u00e9 \u00e9cout\u00e9e."}
                </p>
              </div>
            </div>
            <p className="text-[#6B6355] m-0 mt-5" style={{ fontSize: "13px", lineHeight: 1.7, fontStyle: "italic" }}>
              {"Une discipline d'amour o\u00f9 chacun fait un effort pour l'autre, non pas comme une obligation, mais comme un geste qui nourrit le lien au quotidien."}
            </p>
          </div>

          {/* Attitude & Langage du corps */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-2 mb-3">
                <Flame size={16} className="text-[#C9A84C]" />
                <span className="text-[#C9A84C] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Attitude & Langage du corps"}</span>
              </div>
              <h3 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#1A1A1A" }}>
                {"Le corps transmet des messages continus"}
              </h3>
              <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {"Une personne peut \u00eatre belle et pourtant ne pas attirer, simplement parce qu'elle est ferm\u00e9e, press\u00e9e ou distraite. Une autre peut s\u00e9duire par une pr\u00e9sence douce et une mani\u00e8re de se tenir qui donne envie d'approcher."}
              </p>
              <div className="space-y-3">
                {[
                  { geste: "Ralentir le rythme", effet: "Cr\u00e9e une impression de ma\u00eetrise et de calme" },
                  { geste: "Respirer plus profond\u00e9ment", effet: "D\u00e9tend le corps et ouvre la pr\u00e9sence" },
                  { geste: "Poser la main avec d\u00e9licatesse", effet: "Transmet la tendresse sans envahir" },
                  { geste: "\u00c9couter sans couper la parole", effet: "Montre un respect qui s\u00e9duit profond\u00e9ment" },
                  { geste: "Garder une attention r\u00e9elle dans le regard", effet: "Cr\u00e9e une connexion imm\u00e9diate et m\u00e9morable" },
                ].map((g, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white p-3 border border-black/5">
                    <Feather size={14} className="text-[#C9A84C] mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[#1A1A1A] block" style={{ fontSize: "13px", fontWeight: 700 }}>{g.geste}</span>
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>{g.effet}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="h-[320px] lg:h-[440px] overflow-hidden">
              <ImageWithFallback src="https://images.unsplash.com/photo-1763448817105-33e59ef384e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwaG9sZGluZyUyMGhhbmRzJTIwc3Vuc2V0JTIwcGVhY2VmdWwlMjBjb25uZWN0aW9ufGVufDF8fHx8MTc3Mzg0NzM2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Connexion" className="w-full h-full object-cover" />
            </motion.div>
          </div>

          {/* Ambiance & Lumi\u00e8re + S\u00e9duction culinaire */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#1A1A1A] overflow-hidden">
              <div className="h-[200px] overflow-hidden">
                <ImageWithFallback src="https://images.unsplash.com/photo-1758545692685-e61b35b7e0bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNhbmRsZWxpZ2h0JTIwZGlubmVyJTIwdGFibGUlMjBzZXR0aW5nJTIwYW1iaWVudCUyMHdhcm18ZW58MXx8fHwxNzczODQ3MzY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Ambiance" className="w-full h-full object-cover opacity-80" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sun size={16} className="text-[#C9A84C]" />
                  <span className="text-[#C9A84C] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Ambiance & Lumi\u00e8re"}</span>
                </div>
                <h4 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{"L'art de r\u00e9gler l'espace"}</h4>
                <p className="text-white/60 m-0 mb-4" style={{ fontSize: "12px", lineHeight: 1.7 }}>
                  {"La lumi\u00e8re influence directement l'humeur. Une lumi\u00e8re trop forte peut rendre nerveux et exposer, tandis qu'une lumi\u00e8re plus douce cr\u00e9e un sentiment de s\u00e9curit\u00e9 et d'intimit\u00e9."}
                </p>
                <div className="space-y-2">
                  {["Bougies pour une chaleur dor\u00e9e", "Tonalit\u00e9s chaudes pour la complicit\u00e9", "Tonalit\u00e9s froides pour le calme"].map((t, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                      <span className="text-white/70" style={{ fontSize: "11px" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-[#1A1A1A] overflow-hidden">
              <div className="h-[200px] overflow-hidden">
                <ImageWithFallback src="https://images.unsplash.com/photo-1683619871228-9e5babf14e91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwY29va2luZyUyMGtpdGNoZW4lMjB0b2dldGhlciUyMGxhdWdoaW5nJTIwaG9tZXxlbnwxfHx8fDE3NzM4NDczNjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt={"S\u00e9duction culinaire"} className="w-full h-full object-cover opacity-80" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Coffee size={16} className="text-[#B86B5A]" />
                  <span className="text-[#B86B5A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"S\u00e9duction culinaire"}</span>
                </div>
                <h4 className="text-white m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{"L'art de recevoir"}</h4>
                <p className="text-white/60 m-0 mb-4" style={{ fontSize: "12px", lineHeight: 1.7 }}>
                  {"Manger ensemble cr\u00e9e un rythme partag\u00e9 qui permet au couple de s'\u00e9couter autrement. Un repas pens\u00e9 avec des saveurs \u00e9quilibr\u00e9es, une pr\u00e9sentation soign\u00e9e et la douceur du moment."}
                </p>
                <div className="space-y-2">
                  {["Simplicit\u00e9 \u00e9l\u00e9gante, pas d'exc\u00e8s", "Repas l\u00e9ger pour garder l'\u00e9nergie", "Attention \u00e0 ce que l'autre aime vraiment"].map((t, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#B86B5A]" />
                      <span className="text-white/70" style={{ fontSize: "11px" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Parfum & M\u00e9moire sensorielle */}
          <div className="bg-white border border-black/5 p-8 lg:p-10 mb-14">
            <div className="flex items-center gap-2 mb-4">
              <Flower2 size={16} className="text-[#6B4A8A]" />
              <span className="text-[#6B4A8A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Parfums, peau & m\u00e9moire sensorielle"}</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>Le parfum comme souvenir</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>
                  {"Le parfum s'attache au souvenir et peut faire revenir une \u00e9motion en quelques secondes. Choisi avec soin et port\u00e9 avec mesure, il devient une signature intime qui rassure et attire."}
                </p>
              </div>
              <div>
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>La peau, le toucher</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>
                  {"L'hydratation, la douceur et la sensation au toucher comptent plus qu'on ne le pense. La sensualit\u00e9 passe par des d\u00e9tails que l'on n\u00e9glige parfois."}
                </p>
              </div>
              <div>
                <h4 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>{"Mesure & prudence"}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>
                  {"Tenir compte des allergies et de la sensibilit\u00e9 de l'autre. Le sensoriel doit rester un plaisir et non une contrainte. Un exc\u00e8s peut \u00e9touffer."}
                </p>
              </div>
            </div>
          </div>

          {/* Responsabilit\u00e9, Communication, Rituels, Culture */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
            {[
              { icon: Star, color: "#0066FF", titre: "Responsabilit\u00e9 & Respect", texte: "S\u00e9duire tout en restant responsable. Le d\u00e9sir ne donne pas tous les droits et la libert\u00e9 de l'autre doit rester intacte. La dignit\u00e9 n'est pas n\u00e9gociable. Les cl\u00e9s : respect, consentement, protection et communication." },
              { icon: MessageCircle, color: "#10B981", titre: "Communication \u00e9motionnelle", texte: "\u00catre compatibles ne signifie pas \u00eatre identiques, mais \u00eatre capables d'\u00e9couter, de comprendre et d'ajuster. La parole douce, la capacit\u00e9 de demander, de dire non, et la r\u00e9paration nourrissent l'intimit\u00e9." },
              { icon: Feather, color: "#C9A84C", titre: "Rituels d'apaisement", texte: "Marcher ensemble, se concentrer sur la respiration, s'accorder un silence partag\u00e9 : des pratiques simples qui aident \u00e0 revenir au calme et \u00e0 retrouver une pr\u00e9sence plus profonde dans le couple." },
              { icon: Star, color: "#D4523A", titre: "Dimension culturelle", texte: "L'amour n'a pas une seule forme. Les 54 pays africains offrent autant de mani\u00e8res de courtiser, de c\u00e9l\u00e9brer et de vivre le d\u00e9sir. La culture inspire sans obliger." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white border border-black/5 p-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${item.color}12` }}>
                  <item.icon size={20} style={{ color: item.color }} />
                </div>
                <h4 className="m-0 mb-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px" }}>{item.titre}</h4>
                <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }}>{item.texte}</p>
              </motion.div>
            ))}
          </div>

          {/* Image \u00e9ditoriale culturelle */}
          <div className="relative overflow-hidden h-[280px] lg:h-[350px]">
            <ImageWithFallback src="https://images.unsplash.com/photo-1722481746744-c6c95b900003?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjB3ZWRkaW5nJTIwY2VyZW1vbnklMjBjb2xvcmZ1bCUyMGN1bHR1cmFsJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzczODQ3MzY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt={"Diversit\u00e9 culturelle"} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent flex items-center">
              <div className="max-w-lg px-8">
                <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-2" style={{ fontSize: "10px", fontWeight: 700 }}>{"Diversit\u00e9"}</span>
                <p className="text-white m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 3vw, 24px)", lineHeight: 1.4 }}>
                  {"\"Les mani\u00e8res de courtiser, de c\u00e9l\u00e9brer et de vivre le d\u00e9sir varient selon les histoires, les pays et les valeurs.\""}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Mémo séduction ════════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1000px] mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 30px)" }}>Mémo séduction</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickTips.map((tip, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="bg-[#FAF8F5] p-5 border border-[#D4568A]/10">
                <tip.Icon size={22} className="text-[#D4568A] mb-2" />
                <p className="text-[#4A4A4A] m-0" style={{ fontSize: "13px", lineHeight: 1.7 }}>{tip.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BLOC GLOBAL PARURE & LINGERIE ═══════════════════ */}
      <section className="py-16 lg:py-24 bg-[#1A1A1A] relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(212,86,138,0.06) 0%, transparent 70%)" }} />
        <div className="max-w-[900px] mx-auto px-5 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Gem size={24} className="text-[#D4568A] mx-auto mb-4" />
            <h2 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)" }}>
              {"S\u00e9duction, sensualit\u00e9 et art de la parure"}
            </h2>
            <p className="text-white/50" style={{ fontSize: "14px", lineHeight: 1.9 }}>
              {"S\u00e9duction, sensualit\u00e9 et art de la parure r\u00e9unit plusieurs univers pens\u00e9s autour du corps, de la pr\u00e9sence, du raffinement et de l\u2019identit\u00e9. De la lingerie aux huiles sensorielles, des perles de taille aux accessoires de style, cette s\u00e9lection explore une \u00e9l\u00e9gance incarn\u00e9e, inspir\u00e9e de sensibilit\u00e9s africaines o\u00f9 le d\u00e9tail, le geste, la mati\u00e8re et le symbole occupent une place centrale. Chaque rubrique propose une autre mani\u00e8re de se mettre en valeur\u00a0: plus culturelle, plus sensorielle, plus consciente et plus expressive."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══ PARURE & ART DU CORPS ══════════════════════════════ */}
      <section id="parure" className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={parureImages.waistBeads} alt={"Art de la parure"} className="w-full h-full object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-2 mb-3">
                <Crown size={16} className="text-[#C9A84C]" />
                <span className="text-[#C9A84C] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Art de la parure"}</span>
              </div>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                {"S\u00e9duction, pr\u00e9sence et art de la parure"}
              </h2>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                {"Une esth\u00e9tique du corps, du d\u00e9tail et du symbole inspir\u00e9e des sensibilit\u00e9s africaines."}
              </p>
              <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {"L\u2019espace S\u00e9duction, sensualit\u00e9 et art de la parure propose une lecture plus culturelle, plus expressive et plus raffin\u00e9e de l\u2019apparence. Ici, la mise en valeur de soi ne se r\u00e9duit pas \u00e0 l\u2019ornement\u00a0: elle devient un langage visuel, corporel et symbolique. \u00c0 travers les parures, les mati\u00e8res, les accessoires et les gestes, cette rubrique c\u00e9l\u00e8bre une mani\u00e8re d\u2019habiter son corps avec \u00e9l\u00e9gance, assurance et pr\u00e9sence."}
              </p>
              <div className="space-y-2">
                {["Perles de taille, ornements de hanches, clochettes", "Bijoux de peau, voiles, accessoires symboliques", "Sensualit\u00e9 visuelle, identitaire et subtile", "Esth\u00e9tique chic, raffin\u00e9e et incarn\u00e9e"].map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={12} className="text-[#C9A84C] shrink-0" />
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Catalogue parure */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-[2px] bg-[#C9A84C]" />
              <div>
                <span className="text-[#C9A84C] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Catalogue</span>
                <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>Articles parure & s&eacute;duction</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {parureProducts.map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="bg-white border border-black/5 hover:border-[#C9A84C]/30 hover:shadow-sm transition-all cursor-pointer group overflow-hidden">
                  <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h4 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#C9A84C] transition-colors" style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.3 }}>{p.name}</h4>
                    <span className="text-[#D4568A]" style={{ fontSize: "13px", fontWeight: 700 }}>{p.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Images secondaires parure */}
          <div className="grid grid-cols-3 gap-4 mt-10">
            <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={parureImages.bodyJewelry} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={parureImages.silkDraped} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={parureImages.waistBeads} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 object-top" />
            </div>
          </div>

          <div className="mt-10 text-center">
            <button className="inline-flex items-center gap-2 bg-[#C9A84C] text-white px-6 py-3 hover:bg-[#B08E3A] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              {"Entrez dans l\u2019univers de la parure"} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══ LINGERIE ═══════════════════════════════════════════ */}
      <section id="lingerie-section" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-2 mb-3">
                <Heart size={16} className="text-[#8B2252]" />
                <span className="text-[#8B2252] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>Lingerie</span>
              </div>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                {"Lingerie, mati\u00e8res sensuelles et esth\u00e9tique du d\u00e9sir"}
              </h2>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                {"Des pi\u00e8ces pens\u00e9es pour l\u2019intime, la silhouette et la beaut\u00e9 du d\u00e9tail."}
              </p>
              <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {"La lingerie y est envisag\u00e9e comme un prolongement du style personnel. Elle ne sert pas seulement \u00e0 habiller le corps, mais \u00e0 cr\u00e9er une relation plus sensible avec soi-m\u00eame, avec sa posture, sa confiance et son allure. Dentelles, voiles, satins, mailles fines, coupes flatteuses et d\u00e9tails subtils composent un univers o\u00f9 se rencontrent f\u00e9minit\u00e9, \u00e9l\u00e9gance et sensualit\u00e9."}
              </p>
              <div className="space-y-2">
                {["Pi\u00e8ces confortables et raffin\u00e9es", "Mati\u00e8res douces, coupes valorisantes", "Rencontre entre \u00e9l\u00e9gance et sensibilit\u00e9 africaine", "Lingerie belle, confortable et expressive"].map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={12} className="text-[#8B2252] shrink-0" />
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={parureImages.lingerieElegant} alt={"Lingerie"} className="w-full h-full object-cover" />
            </motion.div>
          </div>

          {/* Catalogue lingerie */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-[2px] bg-[#8B2252]" />
              <div>
                <span className="text-[#8B2252] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Catalogue</span>
                <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>Articles lingerie & intimit&eacute;</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {lingerieProducts.map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="bg-[#FAF8F5] border border-black/5 hover:border-[#8B2252]/30 hover:shadow-sm transition-all cursor-pointer group overflow-hidden">
                  <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h4 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#8B2252] transition-colors" style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.3 }}>{p.name}</h4>
                    <span className="text-[#D4568A]" style={{ fontSize: "13px", fontWeight: 700 }}>{p.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <button className="inline-flex items-center gap-2 bg-[#8B2252] text-white px-6 py-3 hover:bg-[#721A44] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              {"D\u00e9couvrez notre univers lingerie"} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══ RITUELS DU CORPS ═══════════════════════════════════ */}
      <section id="rituels" className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={parureImages.ritualOils} alt={"Rituels du corps"} className="w-full h-full object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-2 mb-3">
                <Droplets size={16} className="text-[#10B981]" />
                <span className="text-[#10B981] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Rituels sensoriels"}</span>
              </div>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                {"Rituels du corps et mati\u00e8res sensorielles"}
              </h2>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                {"Huiles, plantes, laits et pr\u00e9parations inspir\u00e9s des gestes de soin, de beaut\u00e9 et de pr\u00e9sence."}
              </p>
              <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {"Cet univers valorise le toucher, la senteur, la texture et le rituel. Il ne s\u2019agit pas seulement d\u2019utiliser un produit, mais d\u2019entrer dans une exp\u00e9rience\u00a0: prendre soin de sa peau, nourrir sa pr\u00e9sence, s\u2019envelopper d\u2019une mati\u00e8re, laisser une fragrance, cr\u00e9er un moment. Les inspirations africaines y apportent profondeur, authenticit\u00e9 et singularit\u00e9."}
              </p>
              <div className="space-y-2">
                {["Produits pour le soin et le massage", "Mati\u00e8res naturelles, ingr\u00e9dients africains", "Traditions sensorielles et savoir-faire", "Bien-\u00eatre et pr\u00e9sence corporelle"].map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={12} className="text-[#10B981] shrink-0" />
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Catalogue rituels */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-[2px] bg-[#10B981]" />
              <div>
                <span className="text-[#10B981] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Catalogue</span>
                <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>Soins, rituels & mati&egrave;res</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {rituelsProducts.map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="bg-white border border-black/5 hover:border-[#10B981]/30 hover:shadow-sm transition-all cursor-pointer group overflow-hidden">
                  <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h4 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#10B981] transition-colors" style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.3 }}>{p.name}</h4>
                    <span className="text-[#D4568A]" style={{ fontSize: "13px", fontWeight: 700 }}>{p.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <button className="inline-flex items-center gap-2 bg-[#10B981] text-white px-6 py-3 hover:bg-[#0D9668] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              {"Explorez nos rituels sensoriels"} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══ STYLE, PRÉSENCE & EMPREINTE SENSORIELLE ═══════════ */}
      <section id="empreinte" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-2 mb-3">
                <Orbit size={16} className="text-[#6B4A8A]" />
                <span className="text-[#6B4A8A] uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700 }}>{"Empreinte sensorielle"}</span>
              </div>
              <h2 className="m-0 mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                {"Style, pr\u00e9sence et empreinte sensorielle"}
              </h2>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                {"Quand les mati\u00e8res, les senteurs et les d\u00e9tails prolongent l\u2019image pour devenir une signature."}
              </p>
              <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "13px", lineHeight: 1.8 }}>
                {"Le style n\u2019est pas seulement affaire de v\u00eatements ou d\u2019accessoires. Il se construit aussi dans la mani\u00e8re dont une personne occupe l\u2019espace, impose une allure, laisse une sensation, cr\u00e9e un souvenir. Cette approche permet de relier mode, soin, parfum, accessoires et symbolique corporelle dans une seule et m\u00eame proposition coh\u00e9rente."}
              </p>
              <div className="space-y-2">
                {["Textures, senteurs, perception et allure", "Force de pr\u00e9sence et signature visuelle", "Richesse des codes visuels africains", "Univers sophistiqu\u00e9, myst\u00e9rieux et identitaire"].map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={12} className="text-[#6B4A8A] shrink-0" />
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="h-[350px] lg:h-[450px] overflow-hidden">
              <ImageWithFallback src={parureImages.signatureStyle} alt={"Empreinte sensorielle"} className="w-full h-full object-cover" />
            </motion.div>
          </div>

          {/* Catalogue style & pr\u00e9sence */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-[2px] bg-[#6B4A8A]" />
              <div>
                <span className="text-[#6B4A8A] uppercase tracking-[0.2em] block mb-1" style={{ fontSize: "10px", fontWeight: 700 }}>Catalogue</span>
                <h3 className="m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1A1A1A" }}>Style, signature & pr&eacute;sence</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stylePresenceProducts.map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="bg-[#FAF8F5] border border-black/5 hover:border-[#6B4A8A]/30 hover:shadow-sm transition-all cursor-pointer group overflow-hidden">
                  <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h4 className="text-[#1A1A1A] m-0 mb-1 group-hover:text-[#6B4A8A] transition-colors" style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.3 }}>{p.name}</h4>
                    <span className="text-[#D4568A]" style={{ fontSize: "13px", fontWeight: 700 }}>{p.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <button className="inline-flex items-center gap-2 bg-[#6B4A8A] text-white px-6 py-3 hover:bg-[#5A3D75] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>
              {"D\u00e9couvrez une approche du style qui d\u00e9passe l\u2019apparence"} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══ CTA Newsletter ═══════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-[#D4568A] to-[#B86B5A]">
        <div className="max-w-[700px] mx-auto px-5 lg:px-8 text-center">
          <Heart size={28} className="text-white/80 mx-auto mb-4" />
          <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 34px)" }}>Recevez nos conseils séduction</h2>
          <p className="text-white/80 mb-8" style={{ fontSize: "14px", lineHeight: 1.7 }}>
            Chaque semaine, des idées de looks, des routines beauté, des astuces et des conseils pour cultiver votre charme naturel, directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-[500px] mx-auto">
            <input type="email" placeholder="Votre adresse email" className="flex-1 px-5 py-3 bg-white/20 border border-white/30 text-white placeholder-white/60 outline-none focus:border-white transition-colors" style={{ fontSize: "14px" }} />
            <button className="bg-white text-[#D4568A] px-6 py-3 uppercase tracking-[0.1em] hover:bg-white/90 transition-colors" style={{ fontSize: "11px", fontWeight: 700 }}>S'abonner</button>
          </div>
        </div>
      </section>
    </div>
  );
}
