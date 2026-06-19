import React from "react";
import { Link } from "react-router";
import { useDeferredRender } from "../hooks/useDeferredRender";
import {
  ArrowRight,
  TrendingUp,
  Clock,
  Play,
  ChevronRight,
  ChevronLeft,
  Star,
  Sparkles,
  Heart,
  Bookmark,
  Eye,
  Palette,
  Shirt,
  Gem,
  Users,
  Feather,
  Sun,
  Recycle,
  Flame,
  GraduationCap, Music, Glasses, BookOpen, Scissors, Crown, Baby,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { VirtualizedStories } from "../components/VirtualizedStories";
import { DeferredSection } from "../components/DeferredSection";
import { OptimizedSection } from "../components/OptimizedSection";
import { HeroCarousel } from "../components/HeroCarousel";
import { OptimizedPillarGrid } from "../components/OptimizedPillarGrid";
import { OptimizedArticleGrid } from "../components/OptimizedArticleGrid";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { SEO, organizationJsonLd } from "../components/SEO";
import { EditableSection } from "../components/cms/EditableSection";

// Lazy load heavy components to reduce initial bundle and Long Tasks
const ProductsSection = React.lazy(() => import("../components/ProductsSection").then(m => ({ default: m.ProductsSection })));
const HoroscopeSection = React.lazy(() => import("../components/HoroscopeSection").then(m => ({ default: m.HoroscopeSection })));

// ─── Figma editorial portraits (transparent bg) ───────────────────
import figHeadwrap from "figma:asset/ff5a361b0e2f19271dfb36ad6e6a0caada226bdf.png";
import figBantuKnots from "figma:asset/02a8abb52805f17ffb4cccfde22b7012ab4fe08f.png";
import figLaughing from "figma:asset/811ed3ab626b9eeceb9e240822dadb5c4ff86f82.png";
import figColorful from "figma:asset/98f23ebc2627d6879db5047c5558d9626d2e8141.png";
import figGeometric from "figma:asset/4d2d9782d05c2d5c1f820f7a785317f0290728d8.png";
import figTurquoise from "figma:asset/7e9d9331953ef3b392c1b8c7f94b8fab51e773e3.png";
import figLuxuryBags from "figma:asset/c1dc9400f81183975c1e070d77f14e446e0d6207.png";
import figGroupWomen from "figma:asset/e1a5c7f158eca4822137084c5f8986c16b04cf8a.png";
import figBoubouBleu from "figma:asset/857a4a308725032063d6a9f5387b379ddb389cc6.png";

// ─── Images ───────────────────────────────────────────────────────
const img = {
  hero1: "https://images.unsplash.com/photo-1742626181963-1244929d2fdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBsdXh1cnklMjBnb2xkJTIwZ293biUyMHJlZCUyMGNhcnBldCUyMGdsYW1vdXJ8ZW58MXx8fHwxNzczNjY0NzIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  hero2: "https://images.unsplash.com/photo-1663044023244-fd0f2ec01a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMG1vZGVsJTIwYW5rYXJhJTIwd2F4JTIwcHJpbnQlMjBlbGVnYW50JTIwc3R1ZGlvfGVufDF8fHx8MTc3MzY2NDcyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  hero3: "https://images.unsplash.com/photo-1701884315096-bb754d03f308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcXVlZW4lMjBjcm93biUyMGhlYWRwaWVjZSUyMHJlZ2FsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczNjY0NzIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  street: "https://images.unsplash.com/photo-1662988878395-d218d342451c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdHJlZXRzdHlsZSUyMHVyYmFuJTIwTGFnb3MlMjBmYXNoaW9ufGVufDF8fHx8MTc3MzYxMzY3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wedding: "https://images.unsplash.com/photo-1763368160924-abab3611ea3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd2VkZGluZyUyMGVsZWdhbnQlMjB0cmFkaXRpb25hbCUyMGRyZXNzfGVufDF8fHx8MTc3MzYxMzY3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  skincare: "https://images.unsplash.com/photo-1609357912334-e96886c0212b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjByb3V0aW5lJTIwcHJvZHVjdHMlMjBiZWF1dHl8ZW58MXx8fHwxNzczNjEzNjc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  braids: "https://images.unsplash.com/photo-1586583226186-19fa230641a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBoYWlyc3R5bGUlMjBzdHVkaW8lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM2MTM2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  runway: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHJ1bndheSUyMGRlc2lnbmVyJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NzM2MTM2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  textile: "https://images.unsplash.com/photo-1768212565426-58b089b6386d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGV4dGlsZSUyMG1hcmtldCUyMHN0YWxsJTIwdmlicmFudCUyMGZhYnJpY3MlMjBkaXNwbGF5fGVufDF8fHx8MTc3MzgxNTU1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mother: "https://images.unsplash.com/photo-1661256545534-9770a8ea2146?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbW90aGVyJTIwYmFieSUyMHN0eWxpc2glMjBtb2Rlcm4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM2MTM2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  podcast: "https://images.unsplash.com/photo-1690286412268-29fd71ae356b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwbWljcm9waG9uZSUyMHN0dWRpbyUyMHdhcm0lMjBsaWdodHxlbnwxfHx8fDE3NzM2MTM2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  summer: "https://images.unsplash.com/photo-1760003765832-7599a27e7d89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdW1tZXIlMjBkcmVzcyUyMG91dGRvb3IlMjBzdW5saWdodHxlbnwxfHx8fDE3NzM2MDQxMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  makeup: "https://images.unsplash.com/photo-1664117977916-521534a6aa7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtYWtldXAlMjBiZWF1dHklMjBnbGFtJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczNjEzNjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  couple: "https://images.unsplash.com/photo-1755552370673-395ef3f91b49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY291cGxlJTIwZWxlZ2FudCUyMGZvcm1hbCUyMGV2ZW5pbmd8ZW58MXx8fHwxNzczNjEzNjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  colorful: "https://images.unsplash.com/photo-1696962678565-bee84e6b9cb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwY29sb3JmdWwlMjBhZnJpY2FuJTIwcHJpbnQlMjBvdXRmaXQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM4MTQyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  zen: "https://images.unsplash.com/photo-1758274539654-23fa349cc090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWVkaXRhdGlvbiUyMHdlbGxuZXNzJTIwd29tYW4lMjBwZWFjZWZ1bHxlbnwxfHx8fDE3NzM2MTM2ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  atelier: "https://images.unsplash.com/photo-1612353407945-004f2caccd28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGRlc2lnbmVyJTIwYXRlbGllciUyMHNld2luZ3xlbnwxfHx8fDE3NzM2NjA1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  swatches: "https://images.unsplash.com/photo-1630793282756-bf99efa842ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvciUyMHBhbGV0dGUlMjBmYWJyaWMlMjBzd2F0Y2hlcyUyMHRleHRpbGV8ZW58MXx8fHwxNzczNjYwNTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  jewelry: "https://images.unsplash.com/photo-1767096612165-b5a33caa48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhZnJpY2FuJTIwamV3ZWxyeSUyMGhhbmRtYWRlJTIwZ29sZHxlbnwxfHx8fDE3NzM2NjA1Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  pro: "https://images.unsplash.com/photo-1664058467210-11e90b0d8a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBwcm9mZXNzaW9uYWwlMjBvZmZpY2UlMjBlbGVnYW50fGVufDF8fHx8MTc3MzY2MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  casual: "https://images.unsplash.com/photo-1594385464373-91a02a3afeda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjYXN1YWwlMjBjaGljJTIwc3RyZWV0JTIwc3R5bGUlMjBtb2Rlcm58ZW58MXx8fHwxNzczNjYwNTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mirror: "https://images.unsplash.com/photo-1753161022911-53d8bf22f186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1pcnJvciUyMGdldHRpbmclMjByZWFkeSUyMG91dGZpdCUyMGNvbmZpZGVuY2V8ZW58MXx8fHwxNzczNjYwNTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  friperie: "https://images.unsplash.com/photo-1709809081557-78f803ce93a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpZnQlMjBzdG9yZSUyMHZpbnRhZ2UlMjBjbG90aGluZyUyMGFmcmljYW4lMjBmYXNoaW9uJTIwc2Vjb25kaGFuZHxlbnwxfHx8fDE3NzM3NTgzMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  seduction: "https://images.unsplash.com/photo-1673447067622-bbc8a34e2c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwY29uZmlkZW5jZSUyMHNlZHVjdGlvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mzc4NTY2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  // Nouvelles images pour les stories
  marketplace: "https://images.unsplash.com/photo-1752940473518-23e143d69a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBsdXh1cnklMjBtYXJrZXRwbGFjZSUyMHNob3BwaW5nJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzM4OTIwNTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  catalogue: "https://images.unsplash.com/photo-1765607681300-da19cdfd4287?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMG1vZGVsJTIwY2F0YWxvZyUyMGVsZWdhbnQlMjBzdHVkaW98ZW58MXx8fHwxNzczODkzOTQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  boutique: "https://images.unsplash.com/photo-1769107805412-90d9191d53e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYm91dGlxdWUlMjBjbG90aGluZyUyMGRpc3BsYXklMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzM4OTIwNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  friperieVintage: "https://images.unsplash.com/photo-1680345575812-2f6878d7d775?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwdGhyaWZ0JTIwY2xvdGhpbmclMjBhZnJpY2FuJTIwZmFzaGlvbiUyMHNlY29uZGhhbmR8ZW58MXx8fHwxNzczODkyMDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  wellness: "https://images.unsplash.com/photo-1627505889633-aa2acdf80a31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB3ZWxsbmVzcyUyMGludGltYXRlJTIwc2VsZiUyMGNhcmV8ZW58MXx8fHwxNzczODkyMDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  modernFashion: "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdHlsaXNoJTIwb3V0Zml0JTIwbW9kZXJuJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM4OTIwNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  trends: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHRyZW5kcyUyMGNvbG9yZnVsJTIwdmlicmFudCUyMHN0eWxlfGVufDF8fHx8MTc3MzkxMDA1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  luxuryJewelry: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZ29sZCUyMGpld2VscnklMjBsdXh1cnklMjBuZWNrbGFjZXxlbnwxfHx8fDE3NzM5MTAwNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  styleConfident: "https://images.unsplash.com/photo-1726833648010-24958a06c95b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBjb25maWRlbnQlMjBzdHlsZSUyMG1pcnJvciUyMG91dGZpdHxlbnwxfHx8fDE3NzM4OTIwNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  beautyGlam: "https://images.unsplash.com/photo-1560066984-138dadb4c035?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBiZWF1dHklMjBtYWtldXAlMjBnbGFtb3JvdXMlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM5MTAwNTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  lifestylePro: "https://images.unsplash.com/photo-1772714601004-23b94ae3913d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBsaWZlc3R5bGUlMjBwcm9mZXNzaW9uYWwlMjBtb2Rlcm4lMjBlbGVnYW50fGVufDF8fHx8MTc3Mzg5MjA2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  magazineEditorial: "https://images.unsplash.com/photo-1655215081879-0ac1f535b575?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMG1hZ2F6aW5lJTIwZWRpdG9yaWFsJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczODkyMDY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  clubParty: "https://images.unsplash.com/photo-1737649507334-92c9fa4beb7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tZW4lMjBncm91cCUyMGNlbGVicmF0aW9uJTIwZmFzaGlvbiUyMHBhcnR5fGVufDF8fHx8MTc3Mzg5MjA2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  blog: "https://images.unsplash.com/photo-1655720348616-184ae7fad7e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBibG9nJTIwd3JpdGluZyUyMGNvbnRlbnQlMjBjcmVhdG9yfGVufDF8fHx8MTc3Mzg5MjU0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  vetements: "https://images.unsplash.com/photo-1764265150975-b0ebb672bd83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMGRyZXNzJTIwY2xvdGhpbmclMjBlbGVnYW50fGVufDF8fHx8MTc3Mzg5MjU0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  accessoires: "https://images.unsplash.com/photo-1591561954557-26941169b49e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBhY2Nlc3NvcmllcyUyMGJhZ3MlMjBuZWNrbGFjZXxlbnwxfHx8fDE3NzM5MTAwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  chaussures: "https://images.unsplash.com/photo-1580022699787-ad63adf7166c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzaG9lcyUyMGhlZWxzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzM4OTI1NTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bijoux: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwamV3ZWxyeSUyMGdvbGQlMjBuZWNrbGFjZSUyMGJyYWNlbGV0fGVufDF8fHx8MTc3MzkxMDA1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  lunettes: "https://images.unsplash.com/photo-1777982822080-9111f2ed8213?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwc3R5bGlzaCUyMHN1bmdsYXNzZXMlMjBvdXRkb29yfGVufDF8fHx8MTc3OTY5OTAwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  coffrets: "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBoYXQlMjBoZWFkd3JhcCUyMHR1cmJhbnxlbnwxfHx8fDE3NzM4OTI1NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  tissus: "https://images.unsplash.com/photo-1768212565426-58b089b6386d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFicmljJTIwdGV4dGlsZSUyMGNvbG9yZnVsJTIwcGF0dGVybnN8ZW58MXx8fHwxNzczODkyNTUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mercerie: "https://images.unsplash.com/photo-1613555612473-90cf723dfb60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBtYXRlcmlhbHMlMjB0aHJlYWQlMjBidXR0b25zJTIwY3JhZnRzfGVufDF8fHx8MTc3Mzg5MjU1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  motifs: "https://images.unsplash.com/photo-1660695828374-4ff51ac9df5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZ2VvbWV0cmljJTIwcGF0dGVybnMlMjB0ZXh0aWxlcyUyMHByaW50fGVufDF8fHx8MTc3Mzg5MjU1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  imprimes: "https://images.unsplash.com/photo-1761517099171-de5772a56956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYW5rYXJhJTIwd2F4JTIwcHJpbnQlMjBmYWJyaWMlMjBwYXR0ZXJufGVufDF8fHx8MTc3Mzg5MzkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  couleurs: "https://images.unsplash.com/photo-1716471330478-7296f0266c59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWJyYW50JTIwY29sb3JzJTIwcGFpbnQlMjBwYWxldHRlJTIwc3dhdGNoZXN8ZW58MXx8fHwxNzczODkyNTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cahierTendances: "https://images.unsplash.com/photo-1619384846683-8dede3452564?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2tldGNoJTIwZGVzaWduJTIwbm90ZWJvb2slMjB0cmVuZHN8ZW58MXx8fHwxNzczODkyNTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  modeDurable: "https://images.unsplash.com/photo-1773308681738-cc2ca1c5e158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBlY28lMjBmcmllbmRseSUyMG5hdHVyYWx8ZW58MXx8fHwxNzczODkyNTU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  relooking: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtYWtlb3ZlciUyMHRyYW5zZm9ybWF0aW9uJTIwc3R5bGV8ZW58MXx8fHwxNzczOTEwMDU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  marques: "https://images.unsplash.com/photo-1759563871375-a728c4e7218d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYnJhbmQlMjBsb2dvJTIwbHV4dXJ5JTIwbGFiZWx8ZW58MXx8fHwxNzczODkyNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  decoration: "https://images.unsplash.com/photo-1760726744003-e82b5c1e32be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3IlMjBhZnJpY2FuJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzczODkyNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cosmetique: "https://images.unsplash.com/photo-1643379850623-7eb6442cd262?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjBjb3NtZXRpY3MlMjBiZWF1dHklMjBwcm9kdWN0c3xlbnwxfHx8fDE3NzM4OTI1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  maquillage: "https://images.unsplash.com/photo-1761207054290-6d855fce88b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBtYWtldXAlMjBiZWF1dHklMjBnbGFtb3JvdXN8ZW58MXx8fHwxNzczODkzOTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  coiffure: "https://images.unsplash.com/photo-1579748506997-0fd0a0f5ab6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBicmFpZHMlMjBoYWlyc3R5bGUlMjBjb2lmZnVyZXxlbnwxfHx8fDE3NzM4OTI1NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  mariages: "https://images.unsplash.com/photo-1661332517932-2d441bfb2994?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd2VkZGluZyUyMGJyaWRlJTIwZ3Jvb20lMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzM4OTI1NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  generations: "https://images.unsplash.com/photo-1694286080811-e5e416f4fdb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFtaWx5JTIwZ2VuZXJhdGlvbnMlMjBncmFuZG1vdGhlciUyMG1vdGhlciUyMGNoaWxkfGVufDF8fHx8MTc3Mzg5MjU2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  femmesFortes: "https://images.unsplash.com/photo-1581475319737-4ae69b8926c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBzdHJvbmclMjBwb3dlcmZ1bCUyMGNvbmZpZGVudCUyMGxlYWRlcnxlbnwxfHx8fDE3NzM4OTI1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  femmesMamans: "https://images.unsplash.com/photo-1661256545534-9770a8ea2146?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbW90aGVyJTIwYmFieSUyMG5ld2Jvcm4lMjBsb3Zpbmd8ZW58MXx8fHwxNzczODkyNTYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  femmesEnceintes: "https://images.unsplash.com/photo-1612722432474-b971cdcea546?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBwcmVnbmFudCUyMG1hdGVybml0eSUyMGV4cGVjdGluZ3xlbnwxfHx8fDE3NzM5MTAwNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  nouveauNe: "https://images.unsplash.com/photo-1547082722-ebad0c0cb815?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdib3JuJTIwYmFieSUyMGFmcmljYW4lMjBjdXRlJTIwaW5mYW50fGVufDF8fHx8MTc3Mzg5MjU2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  forme: "https://images.unsplash.com/photo-1635863778621-0f114892cf97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBmaXRuZXNzJTIwZXhlcmNpc2UlMjBzcG9ydCUyMGd5bXxlbnwxfHx8fDE3NzM4OTI1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  sport: "https://images.unsplash.com/photo-1771402900038-785d2b4c39b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBmaXRuZXNzJTIwc3BvcnQlMjBhY3RpdmUlMjB3ZWxsbmVzc3xlbnwxfHx8fDE3NzM4OTM5MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  cultures: "https://images.unsplash.com/photo-1772268337010-03e52e5b9a11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyZSUyMHRyYWRpdGlvbmFsJTIwZGFuY2UlMjBtdXNpY3xlbnwxfHx8fDE3NzM4OTI1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  evenements: "https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZXZlbnQlMjBmYXNoaW9uJTIwc2hvdyUyMHJ1bndheSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3Mzg5MjU2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  musiques: "https://images.unsplash.com/photo-1697679183639-8a5b0dea1d03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbXVzaWNpYW4lMjBzaW5nZXIlMjBwZXJmb3JtZXIlMjBmYXNoaW9ufGVufDF8fHx8MTc3Mzg5MjU2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  horoscope: "https://images.unsplash.com/photo-1614089254151-676cc373b01e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6b2RpYWMlMjBob3Jvc2NvcGUlMjBzdGFycyUyMGFzdHJvbG9neXxlbnwxfHx8fDE3NzM4OTI1Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  formation: "https://images.unsplash.com/photo-1773777363893-e03102ae46e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHNjaG9vbCUyMGNsYXNzcm9vbSUyMHRyYWluaW5nfGVufDF8fHx8MTc3Mzg5MjU3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  partenaires: "https://images.unsplash.com/photo-1745847768380-2caeadbb3b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBhcnRuZXJzaGlwJTIwaGFuZHNoYWtlJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NzM4ODc1ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  espaceVendeur: "https://images.unsplash.com/photo-1637328613628-bc050ce89953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWxsZXIlMjB2ZW5kb3IlMjBzaG9wJTIwb3duZXIlMjBib3V0aXF1ZXxlbnwxfHx8fDE3NzM4OTI1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ─── Stories Data — align&eacute;s avec la navigation principale ───────
const stories = [
  { id: 1, label: "Marketplace", image: img.marketplace, color: "#D4523A", to: "/marketplace" },
  { id: 2, label: "Catalogue", image: img.catalogue, color: "#C9A84C", to: "/catalogue" },
  { id: 3, label: "Boutiques", image: img.boutique, color: "#1A1A1A", to: "/boutiques" },
  { id: 4, label: "Friperie", image: img.friperieVintage, color: "#F97316", to: "/friperie" },
  { id: 5, label: "&Eacute;rotisme", image: img.seduction, color: "#D4568A", to: "/seduction" },
  { id: 6, label: "Sexe", image: img.wellness, color: "#10B981", to: "/sexe" },
  { id: 7, label: "Nouveaut&eacute;s", image: img.runway, color: "#E8A830", to: "/nouveautes" },
  { id: 8, label: "Mode", image: img.modernFashion, color: "#D4523A", to: "/mode" },
  { id: 9, label: "Tendances", image: img.trends, color: "#D4568A", to: "/tendances" },
  { id: 10, label: "Luxe", image: img.luxuryJewelry, color: "#C9A84C", to: "/luxe" },
  { id: 11, label: "Style", image: img.styleConfident, color: "#6B6355", to: "/style" },
  { id: 12, label: "Beaut&eacute;", image: img.beautyGlam, color: "#D4568A", to: "/beaute" },
  { id: 13, label: "Lifestyle", image: img.lifestylePro, color: "#5A8F7B", to: "/lifestyle" },
  { id: 14, label: "Magazines", image: img.magazineEditorial, color: "#1A1A1A", to: "/magazines" },
  { id: 15, label: "Blog", image: img.blog, color: "#6366F1", to: "/blog" },
  { id: 16, label: "Club IPPOO", image: img.clubParty, color: "#D4523A", to: "/club-ippoo" },
  { id: 17, label: "V&ecirc;tements", image: img.vetements, color: "#8B5CF6", to: "/vetements" },
  { id: 18, label: "Access.", image: img.accessoires, color: "#EC4899", to: "/accessoires" },
  { id: 19, label: "Chaussures", image: img.chaussures, color: "#F59E0B", to: "/chaussures" },
  { id: 20, label: "Bijoux", image: img.bijoux, color: "#C9A84C", to: "/bijoux" },
  { id: 21, label: "Lunettes", image: img.lunettes, color: "#14B8A6", to: "/lunettes" },
  { id: 22, label: "Coffrets", image: img.coffrets, color: "#F97316", to: "/coffrets-chapeaux" },
  { id: 23, label: "Tissus", image: img.tissus, color: "#D4523A", to: "/tissus" },
  { id: 24, label: "Textile", image: img.textile, color: "#C9A84C", to: "/textile" },
  { id: 25, label: "Mercerie", image: img.mercerie, color: "#8B5CF6", to: "/mercerie" },
  { id: 26, label: "Motifs", image: img.motifs, color: "#D4568A", to: "/motifs" },
  { id: 27, label: "Imprim&eacute;s", image: img.imprimes, color: "#F59E0B", to: "/imprimes" },
  { id: 28, label: "Couleurs", image: img.couleurs, color: "#10B981", to: "/couleurs" },
  { id: 29, label: "Cahier", image: img.cahierTendances, color: "#E8A830", to: "/cahier-tendances" },
  { id: 30, label: "Durable", image: img.modeDurable, color: "#10B981", to: "/mode-durable" },
  { id: 31, label: "Relooking", image: img.relooking, color: "#D4568A", to: "/relooking" },
  { id: 32, label: "Marques", image: img.marques, color: "#1A1A1A", to: "/marques" },
  { id: 33, label: "D&eacute;co", image: img.decoration, color: "#F97316", to: "/decoration" },
  { id: 34, label: "Cosm&eacute;to", image: img.cosmetique, color: "#D4568A", to: "/cosmetique" },
  { id: 35, label: "Maquillage", image: img.maquillage, color: "#EC4899", to: "/maquillage" },
  { id: 36, label: "Coiffure", image: img.coiffure, color: "#8B5CF6", to: "/coiffure" },
  { id: 37, label: "Mariages", image: img.mariages, color: "#C9A84C", to: "/mariages" },
  { id: 38, label: "G&eacute;n&eacute;ra.", image: img.generations, color: "#F59E0B", to: "/generations" },
  { id: 39, label: "Fortes", image: img.femmesFortes, color: "#D4523A", to: "/femmes-fortes" },
  { id: 40, label: "Mamans", image: img.femmesMamans, color: "#EC4899", to: "/femmes-mamans" },
  { id: 41, label: "Enceintes", image: img.femmesEnceintes, color: "#F472B6", to: "/femmes-enceintes" },
  { id: 42, label: "B&eacute;b&eacute;", image: img.nouveauNe, color: "#FBBF24", to: "/nouveau-ne" },
  { id: 43, label: "Zen", image: img.zen, color: "#10B981", to: "/zen" },
  { id: 44, label: "Forme", image: img.forme, color: "#14B8A6", to: "/forme" },
  { id: 45, label: "Sport", image: img.sport, color: "#F97316", to: "/sport" },
  { id: 46, label: "Cultures", image: img.cultures, color: "#8B5CF6", to: "/cultures" },
  { id: 47, label: "Events", image: img.evenements, color: "#C9A84C", to: "/evenements" },
  { id: 48, label: "Musiques", image: img.musiques, color: "#EC4899", to: "/musiques" },
  { id: 49, label: "Horoscope", image: img.horoscope, color: "#8B5CF6", to: "/horoscope" },
  { id: 50, label: "Podcast", image: img.podcast, color: "#D4523A", to: "/podcast" },
  { id: 51, label: "Formation", image: img.formation, color: "#6366F1", to: "/formation-stylisme" },
  { id: 52, label: "Partners", image: img.partenaires, color: "#1A1A1A", to: "/partenaires" },
  { id: 53, label: "Vendeur", image: img.espaceVendeur, color: "#F59E0B", to: "/espace-vendeur" },
];

// ─── Trending ─────────────────────────────────────────────────────
const trending = [
  "Tendance Terracotta",
  "Wax Contemporain",
  "Braids 2026",
  "Skincare Naturel",
  "Style & Confiance",
  "Couleurs de Saison",
  "Luxe Artisanal",
  "Mariages Chic",
];

// ─── L'Univers IPPOO — 15 piliers align&eacute;s sur le menu ──────────
const editoPillars = [
  {
    icon: Gem,
    title: "Marketplace",
    subtitle: "Shopping en ligne",
    desc: "D&eacute;couvrez notre place de march&eacute; d&eacute;di&eacute;e &agrave; la mode africaine : marques, cr&eacute;ateurs et tendances.",
    to: "/marketplace",
    color: "#D4523A",
    image: img.hero1,
  },
  {
    icon: Crown,
    title: "Catalogue",
    subtitle: "Produits & collections",
    desc: "Parcourez notre s&eacute;lection compl&egrave;te : v&ecirc;tements, accessoires, bijoux et pi&egrave;ces d'exception.",
    to: "/catalogue",
    color: "#C9A84C",
    image: img.jewelry,
  },
  {
    icon: Scissors,
    title: "Boutiques",
    subtitle: "Nos partenaires",
    desc: "Nos boutiques et ateliers partenaires : savoir-faire artisanal et cr&eacute;ations sur mesure.",
    to: "/boutiques",
    color: "#1A1A1A",
    image: img.atelier,
  },
  {
    icon: Recycle,
    title: "Friperie",
    subtitle: "Mode durable",
    desc: "Trouvez des pi&egrave;ces uniques et vintage dans notre friperie &eacute;co-responsable.",
    to: "/friperie",
    color: "#F97316",
    image: img.friperie,
  },
  {
    icon: Flame,
    title: "&Eacute;rotisme et S&eacute;duction",
    subtitle: "Sensualit&eacute; & confiance",
    desc: "L'art de la s&eacute;duction &agrave; l'africaine : looks audacieux, attitude et charisme affirm&eacute;.",
    to: "/seduction",
    color: "#D4568A",
    image: img.seduction,
  },
  {
    icon: Heart,
    title: "Sexe & Bien-&ecirc;tre",
    subtitle: "Sant&eacute; & intimit&eacute;",
    desc: "Conseils bien-&ecirc;tre, sant&eacute; intime et &eacute;panouissement personnel dans la bienveillance.",
    to: "/sexe",
    color: "#D4523A",
    image: img.zen,
  },
  {
    icon: Sparkles,
    title: "Nouveaut&eacute;s",
    subtitle: "Derni&egrave;res sorties",
    desc: "Les toutes derni&egrave;res tendances, collections et coups de c&oelig;ur de la r&eacute;daction.",
    to: "/nouveautes",
    color: "#E8A830",
    image: img.runway,
  },
  {
    icon: Shirt,
    title: "Mode",
    subtitle: "Cr&eacute;ateurs & d&eacute;fil&eacute;s",
    desc: "Suivez l'actualit&eacute; de la mode africaine : podiums, cr&eacute;ateurs et collections in&eacute;dites.",
    to: "/mode",
    color: "#D4523A",
    image: img.hero2,
  },
  {
    icon: TrendingUp,
    title: "Tendances",
    subtitle: "Ce qui fait le buzz",
    desc: "Rep&eacute;rez les tendances du moment : couleurs, coupes, motifs et accessoires must-have.",
    to: "/tendances",
    color: "#D4568A",
    image: img.colorful,
  },
  {
    icon: Gem,
    title: "Luxe",
    subtitle: "Pr&ecirc;t &agrave; porter de luxe",
    desc: "L'excellence de la mode africaine : pi&egrave;ces d'exception, mati&egrave;res nobles et savoir-faire artisanal.",
    to: "/luxe",
    color: "#C9A84C",
    image: img.hero3,
  },
  {
    icon: Glasses,
    title: "Style",
    subtitle: "Conseil & relooking",
    desc: "Trouvez votre style personnel : conseils morpho, associations et astuces pour affirmer votre identit&eacute;.",
    to: "/style",
    color: "#6B6355",
    image: img.mirror,
  },
  {
    icon: Sparkles,
    title: "Beaut&eacute;",
    subtitle: "Soin & maquillage",
    desc: "Routines beaut&eacute;, coiffures protectrices et cosm&eacute;tique naturelle pour sublimer votre teint.",
    to: "/beaute",
    color: "#D4568A",
    image: img.makeup,
  },
  {
    icon: Sun,
    title: "Lifestyle",
    subtitle: "Art de vivre",
    desc: "Culture, bien-&ecirc;tre, d&eacute;coration et inspirations pour un quotidien &eacute;l&eacute;gant et &eacute;quilibr&eacute;.",
    to: "/lifestyle",
    color: "#5A8F7B",
    image: img.pro,
  },
  {
    icon: BookOpen,
    title: "Magazines",
    subtitle: "Nos &eacute;ditions",
    desc: "Le magazine digital IPPOO : dossiers mode, interviews exclusives et portfolios inspir&eacute;s.",
    to: "/magazines",
    color: "#1A1A1A",
    image: img.podcast,
  },
  {
    icon: Users,
    title: "Club IPPOO",
    subtitle: "Communaut&eacute; & avantages",
    desc: "Rejoignez le Club IPPOO : acc&egrave;s exclusif, &eacute;v&eacute;nements priv&eacute;s et r&eacute;seau de passionn&eacute;s.",
    to: "/club-ippoo",
    color: "#D4523A",
    image: img.couple,
  },
];

// ─── Nouveautes ───────────────────────────────────────────────────
const nouveautes = [
  { id: 1, image: img.runway, cat: "MODE", title: "Les podiums de Dakar révèlent les tendances printemps 2026", date: "15 Mars 2026", readTime: "5 min", to: "/mode" },
  { id: 2, image: img.makeup, cat: "BEAUTÉ", title: "Maquillage doré et terracotta : le guide cérémonies", date: "14 Mars 2026", readTime: "7 min", to: "/maquillage" },
  { id: 3, image: img.street, cat: "STREETSTYLE", title: "Lagos street style : 12 looks qui nous inspirent", date: "13 Mars 2026", readTime: "4 min", to: "/mode" },
  { id: 4, image: img.skincare, cat: "SOIN", title: "Routine éclat au karité pour peaux noires et métisses", date: "12 Mars 2026", readTime: "6 min", to: "/cosmetique" },
  { id: 5, image: img.wedding, cat: "MARIAGES", title: "Mariage africain chic : les codes vestimentaires", date: "11 Mars 2026", readTime: "8 min", to: "/mariages" },
  { id: 6, image: img.hero3, cat: "ACCESSOIRES", title: "Bijoux dorés et ornements : pièces iconiques", date: "10 Mars 2026", readTime: "5 min", to: "/accessoires" },
];

// ─── Mode articles ────────────────────────────────────────────────
const modeArticles = [
  { id: 1, image: img.hero1, cat: "PR\u00caT \u00c0 PORTER DE LUXE", title: "Élégance africaine contemporaine : les créateurs qui redéfinissent la mode", excerpt: "De Lagos à Paris, une nouvelle génération impose une vision audacieuse et résolument moderne.", date: "15 Mars 2026", readTime: "8 min" },
  { id: 2, image: img.colorful, cat: "LOOKBOOK", title: "10 looks de printemps : du bureau au cocktail", date: "13 Mars 2026", readTime: "5 min" },
  { id: 3, image: img.summer, cat: "CAPSULE", title: "Garde-robe capsule : les 15 pièces essentielles", date: "12 Mars 2026", readTime: "10 min" },
  { id: 4, image: img.street, cat: "STREET STYLE", title: "Accra Fashion Week : les plus beaux looks repérés", date: "11 Mars 2026", readTime: "6 min" },
];

// ─── Couleur articles ─────────────────────────────────────────────
const couleurArticles = [
  { id: 1, image: img.hero2, title: "Comment trouver les teintes qui illuminent votre teint", desc: "Chaque carnation a ses alliées naturelles. Repérer les couleurs qui intensifient le regard ou adoucissent les traits change tout.", readTime: "6 min" },
  { id: 2, image: img.swatches, title: "Créer des harmonies élégantes : le guide pratique", desc: "Associations de couleurs, contrastes maîtrisés, touches colorées par petites doses pour un rendu soigné et personnel.", readTime: "7 min" },
  { id: 3, image: img.textile, title: "Structurer une silhouette par la couleur", desc: "Des contrastes stratégiques pour équilibrer les proportions, allonger la ligne et affirmer son style.", readTime: "5 min" },
];

// ─── Beaute articles ──────────────────────────────────────────────
const beauteArticles = [
  { id: 1, image: img.braids, cat: "COIFFURE", title: "Braids, locks et coiffures protectrices : 20 inspirations pour cet été", excerpt: "Les styles capillaires qui allient beauté, praticité et héritage culturel.", readTime: "7 min" },
  { id: 2, image: img.skincare, cat: "SOIN", title: "Les actifs naturels africains à connaître absolument", readTime: "6 min" },
  { id: 3, image: img.makeup, cat: "MAQUILLAGE", title: "No-makeup makeup : sublimer votre teint au naturel", readTime: "5 min" },
];

// ─── Marques / Decryptage ─────────────────────────────────────────
const marqueArticles = [
  { id: 1, image: img.atelier, title: "Décryptage : comment évaluer la qualité d'une pièce", tags: ["Coupe", "Finitions", "Durabilité"], readTime: "8 min" },
  { id: 2, image: img.jewelry, title: "Investir dans l'iconique : le luxe comme culture du détail", tags: ["Luxe", "Artisanal", "Investissement"], readTime: "6 min" },
  { id: 3, image: img.casual, title: "Construire un dressing aligné avec son budget et ses priorités", tags: ["Budget", "Capsule", "Stratégie"], readTime: "7 min" },
];

// ─── Lifestyle articles ──────────────────────────────────────────
const lifestyleArticles = [
  { id: 1, image: img.mother, label: "MAMANS", title: "Style & maternité : rester soi-même avec élégance", to: "/femmes-mamans" },
  { id: 2, image: img.zen, label: "BIEN-ÊTRE", title: "Rituels beauté au karité et huile de baobab", to: "/zen" },
  { id: 3, image: img.pro, label: "ACTIVES", title: "Dressing fonctionnel : gagner du temps le matin sans sacrifier l'allure", to: "/lifestyle" },
  { id: 4, image: img.couple, label: "SOCIÉTÉ", title: "Femmes influentes : portrait de 5 entrepreneures de la mode africaine", to: "/femmes-mamans" },
];

// ─── Mini blog cards ──────────────────────────────────────────────
const blogMini = [
  { id: 1, image: img.hero1, cat: "Mode", title: "Silhouettes fluides : le retour du drapé", to: "/blog" },
  { id: 2, image: img.makeup, cat: "Beauté", title: "Teint lumineux : les secrets d'un glow durable", to: "/blog" },
  { id: 3, image: img.hero3, cat: "Luxe", title: "Or mat : la finition qui change tout", to: "/blog" },
  { id: 4, image: img.summer, cat: "Style", title: "Les essentiels pour voyager léger", to: "/blog" },
  { id: 5, image: img.braids, cat: "Coiffure", title: "Tresses et braids : styles de l'année", to: "/blog" },
  { id: 6, image: img.skincare, cat: "Soin", title: "Actifs naturels africains à connaître", to: "/blog" },
];

// ─── Hero Slides ──────────────────────────────────────────────────
const heroSlides = [
  {
    image: img.hero1,
    tag: "PRÊT À PORTER DE LUXE AFRICAIN",
    title: "L'excellence du luxe africain : élégance, savoir-faire et héritage",
    excerpt: "Des ateliers de Dakar aux défilés de Lagos, le prêt à porter de luxe africain impose ses codes au monde entier. Découvrez une mode qui allie héritage ancestral et raffinement contemporain.",
    cta: "Découvrir IPPOO",
    to: "/catalogue",
  },
  {
    image: img.hero2,
    tag: "OR & PRESTIGE",
    title: "Bijoux d'exception, robes d'apparat : quand la mode devient art",
    excerpt: "Or mat, bronze antique et pierres précieuses : les créateurs africains réinventent le luxe avec des matières nobles et un savoir-faire transmis de génération en génération.",
    cta: "Explorer le luxe",
    to: "/luxe",
  },
  {
    image: img.hero3,
    tag: "ÉLÉGANCE INTEMPORELLE",
    title: "Soie, bazin et broderies : les tissus précieux de la mode africaine",
    excerpt: "Des drapés de soie aux broderies à la main, chaque pièce raconte une histoire de maîtrise et de beauté. L'artisanat africain au sommet de son art.",
    cta: "Voir la collection",
    to: "/accessoires",
  },
];

// ─── Section Header ───────────��───────────────────────────────────
function SectionHeader({
  tag,
  title,
  to,
  tagColor = "#D4523A",
}: {
  tag: string;
  title: string;
  to: string;
  tagColor?: string;
}) {
  return (
    <div className="flex items-center justify-between mb-6 lg:mb-8 pb-3 border-b-2 border-[#1A1A1A]">
      <div className="flex items-center gap-3">
        <span
          className="text-white px-3 py-1 uppercase tracking-[0.1em]"
          style={{ fontSize: "10px", fontWeight: 700, backgroundColor: tagColor }}
        >
          {tag}
        </span>
        <h2
          className="uppercase m-0"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(18px, 2.5vw, 24px)",
            letterSpacing: "0.03em",
          }}
        >
          {title}
        </h2>
      </div>
      <Link
        to={to}
        className="text-[#D4523A] flex items-center gap-1 uppercase tracking-wider shrink-0"
        style={{ fontSize: "11px", fontWeight: 700 }}
      >
        Tout voir <ArrowRight size={13} />
      </Link>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// HOME COMPONENT
// ═══════════════════════════════════════════════════════════════════
export function Home() {
  const [liked, setLiked] = React.useState<Set<number>>(new Set());
  const [saved, setSaved] = React.useState<Set<number>>(new Set());
  const [showMoreBlog, setShowMoreBlog] = React.useState(false);
  const showBelowFold = useDeferredRender(1);

  // Optimisation: useCallback pour éviter la recréation des fonctions à chaque render
  const toggleLike = React.useCallback((id: number) => {
    setLiked((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }, []);

  const toggleSave = React.useCallback((id: number) => {
    setSaved((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }, []);

  return (
    <div>
      <SEO
        title="Mode africaine et marketplace lifestyle"
        description="IPPOO Fashion — Découvrez les meilleurs créateurs africains : vêtements, beauté, accessoires, friperie haut de gamme et bien plus."
        url="/"
        jsonLd={organizationJsonLd()}
      />
      {/* CMS-editable hero banner (visible only when admin sets content or toggles visibility) */}
      <EditableSection pageId="home" slotId="hero" />
      {/* ═══ TRENDING TICKER ═══ */}
      <div className="bg-[#F5F0EB] border-b border-black/5 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-2.5 flex items-center gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <TrendingUp size={13} className="text-[#D4523A]" />
            <span className="text-[#D4523A] uppercase tracking-[0.15em]" style={{ fontSize: "9px", fontWeight: 700 }}>
              Tendances
            </span>
          </div>
          <div className="overflow-hidden flex-1">
            <div className="flex gap-6 whitespace-nowrap">
              {[...trending, ...trending].map((t, i) => (
                <span key={i} className="text-[#6B6355]" style={{ fontSize: "12px" }}>
                  {t}
                  <span className="text-[#D4B68A] mx-3">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ STORIES BAR ═══ */}
      <div className="bg-white border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-4">
          <VirtualizedStories stories={stories} />
        </div>
      </div>

      {/* ═══ HERO - A LA UNE ═══ */}
      <HeroCarousel slides={heroSlides} decorativeImage={figLuxuryBags} />

      {showBelowFold && <>
      {/* ═══ L'UNIVERS IPPOO FASHION — Manifeste éditorial ═══ */}
      <section className="bg-white border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-16">
          {/* Intro with floating portraits */}
          <div className="relative text-center max-w-3xl mx-auto mb-10 lg:mb-14">
            {/* Floating portrait left — desktop only */}
            <div className="hidden xl:block absolute -left-[220px] top-1/2 -translate-y-1/2">
              <img src={figHeadwrap} alt="IPPOO Fashion" className="w-[180px] h-auto drop-shadow-[0_8px_30px_rgba(184,107,90,0.15)]" />
            </div>
            {/* Floating portrait right — desktop only */}
            <div className="hidden xl:block absolute -right-[220px] top-1/2 -translate-y-1/2">
              <img src={figBantuKnots} alt="IPPOO Fashion" className="w-[170px] h-auto drop-shadow-[0_8px_30px_rgba(184,107,90,0.15)]" />
            </div>

            <span className="text-[#D4B68A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
              L'univers IPPOO
            </span>
            <h2
              className="m-0 mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(24px, 4vw, 38px)",
                letterSpacing: "0.02em",
                lineHeight: 1.15,
              }}
            >
              L'inspiration qui devient action
            </h2>
            <p className="text-[#6B6355] m-0" style={{ fontSize: "15px", lineHeight: 1.8 }}>
              IPPOO FASHION est un espace où l'on découvre des tendances, repère des nouveautés et apprend à les adapter à sa morphologie, son quotidien, sa culture et ses objectifs. La ligne éditoriale relie toujours l'inspiration à l'action, pour construire une allure actuelle, élégante et personnelle.
            </p>
          </div>

          {/* 9 piliers — un par section du menu - Optimisé */}
          <OptimizedPillarGrid pillars={editoPillars} visibleCount={6} />
        </div>
      </section>

      {/* ═══ EDITORIAL BANNER — Groupe de femmes ═══ */}
      <section className="relative overflow-hidden bg-[#F5F0EB] border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
            <div className="py-10 lg:py-16 lg:pr-10">
              <span className="text-[#D4B68A] uppercase tracking-[0.2em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
                Ode à la beauté africaine
              </span>
              <h2
                className="m-0 mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(24px, 4vw, 36px)",
                  lineHeight: 1.15,
                  letterSpacing: "0.02em",
                }}
              >
                Célébrer la diversité, la force et l'élégance
              </h2>
              <p className="text-[#6B6355] m-0 mb-6" style={{ fontSize: "14px", lineHeight: 1.8 }}>
                IPPOO met en lumière la beauté plurielle du continent : des silhouettes sculpturales aux tenues éclatantes, des bijoux ancestraux aux coupes contemporaines. Chaque image est un manifeste de fierté et de style.
              </p>
              <Link
                to="/mode"
                className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 uppercase tracking-[0.1em] hover:bg-[#D4523A] transition-all duration-300 group"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                Découvrir la mode IPPOO <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative overflow-hidden h-[350px] lg:h-[450px]">
              <img src={figGroupWomen} alt="Beauté africaine - IPPOO Fashion" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#F5F0EB]/30 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SELECTION NOUVEAUTES ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <SectionHeader tag="Nouveau" title="Sélection de nouveautés" to="/tendances" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {nouveautes.map((item, i) => (
            <div key={item.id}>
              <Link to={item.to} className="block bg-white border border-black/5">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className="bg-[#1A1A1A] text-white px-2.5 py-1 uppercase tracking-[0.1em]"
                      style={{ fontSize: "9px", fontWeight: 700 }}
                    >
                      {item.cat}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex flex-col gap-2">
                    <button
                      onClick={(e) => { e.preventDefault(); toggleLike(item.id); }}
                      className="w-8 h-8 flex items-center justify-center bg-white/90"
                    >
                      <Heart
                        size={14}
                        className={liked.has(item.id) ? "text-red-500 fill-red-500" : "text-[#1A1A1A]"}
                      />
                    </button>
                    <button
                      onClick={(e) => { e.preventDefault(); toggleSave(item.id); }}
                      className="w-8 h-8 flex items-center justify-center bg-white/90"
                    >
                      <Bookmark
                        size={14}
                        className={saved.has(item.id) ? "text-[#D4B68A] fill-[#D4B68A]" : "text-[#1A1A1A]"}
                      />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <h3
                    className="m-0 mb-2 line-clamp-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "16px",
                      lineHeight: 1.35,
                    }}
                  >
                    {item.title}
                  </h3>
                  <div
                    className="flex items-center gap-3 text-[#6B6355]/60"
                    style={{ fontSize: "11px" }}
                  >
                    <span>{item.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} /> {item.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ BAND IPPOO ═══ */}
      <div className="bg-[#1A1A1A] py-3">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex items-center justify-center gap-3">
          <span
            className="text-[#D4B68A] uppercase tracking-[0.3em]"
            style={{ fontSize: "10px", fontFamily: "'Playfair Display', serif" }}
          >
            IPPOO FASHION
          </span>
          <span className="text-white/30" style={{ fontSize: "10px" }}>
            ---
          </span>
          <span
            className="text-white/50"
            style={{ fontSize: "10px", letterSpacing: "0.15em" }}
          >
            MODE &bull; BEAUTÉ &bull; CULTURE &bull; LIFESTYLE
          </span>
        </div>
      </div>

      {/* ═══ MODE & TENDANCES ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <SectionHeader tag="Mode" title="Mode & Tendances" to="/mode" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main featured */}
          <div className="lg:col-span-7">
            <Link to="/mode" className="group block relative overflow-hidden">
              <div className="aspect-[16/10]">
                <ImageWithFallback
                  src={modeArticles[0].image}
                  alt={modeArticles[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-8">
                <span
                  className="bg-[#D4523A] text-white px-2.5 py-1 uppercase tracking-wider"
                  style={{ fontSize: "10px", fontWeight: 700 }}
                >
                  {modeArticles[0].cat}
                </span>
                <h3
                  className="text-white mt-3 mb-2 max-w-xl"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(20px, 3vw, 30px)",
                    lineHeight: 1.2,
                  }}
                >
                  {modeArticles[0].title}
                </h3>
                <p
                  className="text-white/65 max-w-md hidden sm:block"
                  style={{ fontSize: "14px", lineHeight: 1.6 }}
                >
                  {modeArticles[0].excerpt}
                </p>
                <div
                  className="flex items-center gap-3 mt-3 text-white/45"
                  style={{ fontSize: "11px" }}
                >
                  <span>{modeArticles[0].date}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} /> {modeArticles[0].readTime}
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Side cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {modeArticles.slice(1).map((a, i) => (
              <div key={a.id}>
                <Link to="/mode" className="flex gap-4 items-start">
                  <div className="w-[120px] h-[85px] lg:w-[140px] lg:h-[100px] shrink-0 overflow-hidden">
                    <ImageWithFallback
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span
                      className="text-[#D4523A] uppercase tracking-wider"
                      style={{ fontSize: "9px", fontWeight: 700 }}
                    >
                      {a.cat}
                    </span>
                    <h4
                      className="mt-1 mb-1.5 line-clamp-2"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "15px",
                        lineHeight: 1.35,
                      }}
                    >
                      {a.title}
                    </h4>
                    <div
                      className="flex items-center gap-3 text-[#6B6355]/50"
                      style={{ fontSize: "10px" }}
                    >
                      <span>{a.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={10} /> {a.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}

            {/* Newsletter mini */}
            <div className="bg-[#1A1A1A] p-5 mt-auto">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={14} className="text-[#D4B68A]" />
                <h4
                  className="uppercase tracking-[0.12em] text-[#D4B68A] m-0"
                  style={{ fontSize: "11px" }}
                >
                  Newsletter
                </h4>
              </div>
              <p
                className="text-white/50 mb-3"
                style={{ fontSize: "12px", lineHeight: 1.6 }}
              >
                Le meilleur d'IPPOO chaque semaine.
              </p>
              <div className="flex gap-0">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 bg-white/10 border border-white/15 border-r-0 px-4 py-2.5 text-white placeholder-white/30"
                  style={{ fontSize: "12px" }}
                />
                <button
                  className="bg-[#D4523A] text-white px-4 py-2.5 uppercase tracking-wider"
                  style={{ fontSize: "10px", fontWeight: 700 }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LA COULEUR AU CENTRE ═══ */}
      <section className="bg-gradient-to-br from-[#F5F0EB] to-[#EDE5D8]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <div className="flex items-center justify-between mb-6 lg:mb-8 pb-3 border-b-2 border-[#C9A84C]">
            <div className="flex items-center gap-3">
              <span className="bg-[#C9A84C] text-white px-3 py-1 uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                Couleur
              </span>
              <h2
                className="uppercase m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(18px, 2.5vw, 24px)",
                  letterSpacing: "0.03em",
                }}
              >
                La Couleur au Centre
              </h2>
            </div>
            <Link
              to="/couleurs"
              className="text-[#C9A84C] flex items-center gap-1 uppercase tracking-wider shrink-0"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              Tout voir <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
            {couleurArticles.map((a, i) => (
              <div key={a.id}>
                <Link to="/couleurs" className="block bg-white">
                  <div className="overflow-hidden aspect-[4/3]">
                    <ImageWithFallback
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3
                      className="m-0 mb-2 line-clamp-2"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "17px",
                        lineHeight: 1.35,
                      }}
                    >
                      {a.title}
                    </h3>
                    <p className="text-[#6B6355] m-0 mb-3 line-clamp-2" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                      {a.desc}
                    </p>
                    <span className="flex items-center gap-1 text-[#6B6355]/50" style={{ fontSize: "10px" }}>
                      <Clock size={10} /> {a.readTime}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BEAUTE & COSMETIQUE ═══ */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
          <SectionHeader
            tag="Beauté"
            title="Beauté & Cosmétique"
            to="/beaute"
            tagColor="#D4568A"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Featured beauty */}
            <div className="lg:col-span-2">
              <Link to="/beaute" className="group block relative overflow-hidden">
                <div className="aspect-[16/10]">
                  <ImageWithFallback
                    src={beauteArticles[0].image}
                    alt={beauteArticles[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-8">
                  <span
                    className="bg-[#D4568A] text-white px-2.5 py-1 uppercase tracking-wider"
                    style={{ fontSize: "10px", fontWeight: 700 }}
                  >
                    {beauteArticles[0].cat}
                  </span>
                  <h3
                    className="text-white mt-3 mb-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(18px, 2.5vw, 26px)",
                      lineHeight: 1.25,
                    }}
                  >
                    {beauteArticles[0].title}
                  </h3>
                  <p
                    className="text-white/65 max-w-md hidden sm:block"
                    style={{ fontSize: "13px", lineHeight: 1.6 }}
                  >
                    {beauteArticles[0].excerpt}
                  </p>
                </div>
              </Link>
            </div>

            {/* Side beauty cards */}
            <div className="flex flex-col gap-5">
              {beauteArticles.slice(1).map((a) => (
                <Link key={a.id} to="/beaute" className="group block">
                  <div className="overflow-hidden aspect-[4/3] mb-3">
                    <ImageWithFallback
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span
                    className="text-[#D4568A] uppercase tracking-wider"
                    style={{ fontSize: "9px", fontWeight: 700 }}
                  >
                    {a.cat}
                  </span>
                  <h4
                    className="mt-1 line-clamp-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "15px",
                      lineHeight: 1.35,
                    }}
                  >
                    {a.title}
                  </h4>
                  <span
                    className="flex items-center gap-1 text-[#6B6355]/50 mt-1.5"
                    style={{ fontSize: "10px" }}
                  >
                    <Clock size={10} /> {a.readTime}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DECRYPTAGE MARQUES ═══ */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        {/* Floating editorial portrait */}
        <div className="hidden xl:block absolute right-8 top-8 pointer-events-none" style={{ opacity: 0.12 }}>
          <img src={figTurquoise} alt="" className="w-[280px] h-auto" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14 relative z-10">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/15">
            <div className="flex items-center gap-3">
              <Gem size={16} className="text-[#D4B68A]" />
              <h2
                className="text-white uppercase m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(18px, 2.5vw, 24px)",
                  letterSpacing: "0.03em",
                }}
              >
                Décryptage Marques
              </h2>
            </div>
            <Link
              to="/marques"
              className="text-[#D4B68A] flex items-center gap-1 uppercase tracking-wider shrink-0"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              Toutes les marques <ArrowRight size={13} />
            </Link>
          </div>

          <p className="text-white/50 max-w-2xl mb-8" style={{ fontSize: "14px", lineHeight: 1.7 }}>
            Un regard attentif sur la coupe, la qualite, les finitions, la coherence stylistique, la durabilite et le positionnement prix. Pour acheter avec discernement et construire une garde-robe alignee avec ses priorites.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {marqueArticles.map((a, i) => (
              <div key={a.id}>
                <Link to="/marques" className="group block">
                  <div className="overflow-hidden aspect-[4/3] mb-4 relative">
                    <ImageWithFallback
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/10" />
                  </div>
                  <h3
                    className="text-white m-0 mb-3 line-clamp-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "17px",
                      lineHeight: 1.35,
                    }}
                  >
                    {a.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {a.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-white/8 text-white/50 px-2.5 py-1 uppercase tracking-wider"
                        style={{ fontSize: "9px" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-white/30" style={{ fontSize: "10px" }}>
                    <Clock size={10} /> {a.readTime}
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MARIAGES & EVENEMENTS ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <SectionHeader
          tag="Événements"
          title="Mariages & Cérémonies"
          to="/mariages"
          tagColor="#C9A84C"
        />

        <div className="overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 lg:mx-0 lg:px-0">
          <div className="flex gap-5 lg:grid lg:grid-cols-4">
            {[
              { image: img.wedding, cat: "MARIAGE", title: "Mariage africain chic : les codes vestimentaires à connaître", readTime: "6 min" },
              { image: img.couple, cat: "CÉRÉMONIE", title: "Tenue d'invitée : comment briller sans voler la vedette", readTime: "5 min" },
              { image: img.hero3, cat: "ACCESSOIRES", title: "Bijoux dorés et ornements : les pièces cérémoniales iconiques", readTime: "4 min" },
              { image: img.colorful, cat: "COULEURS", title: "Les palettes idéales pour un mariage de saison", readTime: "5 min" },
            ].map((item, i) => (
              <div key={i} className="min-w-[260px] lg:min-w-0 flex-1">
                <Link to="/mariages" className="group block">
                  <div className="overflow-hidden aspect-[3/4] mb-3 relative">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className="bg-[#C9A84C] text-white px-2 py-0.5 uppercase tracking-wider"
                        style={{ fontSize: "9px", fontWeight: 700 }}
                      >
                        {item.cat}
                      </span>
                    </div>
                  </div>
                  <h3
                    className="m-0 mb-1 line-clamp-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "15px",
                      lineHeight: 1.35,
                    }}
                  >
                    {item.title}
                  </h3>
                  <span
                    className="flex items-center gap-1 text-[#6B6355]/50"
                    style={{ fontSize: "10px" }}
                  >
                    <Clock size={10} /> {item.readTime}
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEMMES ACTIVES & MAMANS — Citation editoriale ═══ */}
      <section className="bg-[#F5F0EB] border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <span className="text-[#5A8F7B] uppercase tracking-[0.15em] mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
                Femmes & Mamans
              </span>
              <h2
                className="m-0 mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px, 3.5vw, 34px)",
                  lineHeight: 1.15,
                  letterSpacing: "0.02em",
                }}
              >
                Un style pratique, élégant et aligné avec votre quotidien
              </h2>
              <p className="text-[#6B6355] m-0 mb-5" style={{ fontSize: "15px", lineHeight: 1.8 }}>
                Pour les femmes actives et les mamans, IPPOO développe une approche du style centrée sur l'organisation et le confort chic : dressing fonctionnel, formules d'ensembles faciles à reproduire, vêtements agréables qui restent flatteurs et actuels. Des solutions pour retrouver une image qui fait du bien, dans un esprit de simplicité et de cohérence.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/femmes-mamans"
                  className="inline-flex items-center gap-2 bg-[#5A8F7B] text-white px-5 py-3 uppercase tracking-[0.1em]"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  Femmes & Mamans <ArrowRight size={13} />
                </Link>
                <Link
                  to="/lifestyle"
                  className="inline-flex items-center gap-2 border border-[#5A8F7B] text-[#5A8F7B] px-5 py-3 uppercase tracking-[0.1em]"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  Lifestyle
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-end">
              <div className="relative">
                <img src={figBoubouBleu} alt="Style IPPOO" className="w-[280px] lg:w-[340px] h-auto drop-shadow-[0_12px_40px_rgba(0,0,0,0.12)]" />
                <div className="absolute -bottom-3 -left-3 bg-[#5A8F7B] text-white px-4 py-2 uppercase tracking-[0.12em]" style={{ fontSize: "9px", fontWeight: 700 }}>
                  Confort & Style
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LIFESTYLE / SOCIETE + PODCAST ═══ */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Lifestyle */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span
                  className="bg-[#5A8F7B] text-white px-3 py-1 uppercase tracking-[0.1em]"
                  style={{ fontSize: "10px", fontWeight: 700 }}
                >
                  Lifestyle
                </span>
                <h3
                  className="text-white m-0 uppercase"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "18px",
                    letterSpacing: "0.04em",
                  }}
                >
                  Société & Inspirations
                </h3>
              </div>
              <div className="space-y-5">
                {lifestyleArticles.map((a, i) => (
                  <div key={a.id}>
                    <Link to={a.to} className="group flex gap-4 items-start">
                      <div className="w-[100px] h-[72px] shrink-0 overflow-hidden">
                        <ImageWithFallback
                          src={a.image}
                          alt={a.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span
                          className="text-[#D4B68A] uppercase tracking-wider"
                          style={{ fontSize: "9px", fontWeight: 700 }}
                        >
                          {a.label}
                        </span>
                        <h5
                          className="text-white mt-1 line-clamp-2 m-0"
                          style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "14px",
                            lineHeight: 1.4,
                          }}
                        >
                          {a.title}
                        </h5>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              <Link
                to="/lifestyle"
                className="inline-flex items-center gap-2 text-[#D4B68A] mt-6 uppercase tracking-wider"
                style={{ fontSize: "11px", fontWeight: 700 }}
              >
                Voir plus <ArrowRight size={13} />
              </Link>
            </div>

            {/* Podcast */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span
                  className="bg-[#D4523A] text-white px-3 py-1 uppercase tracking-[0.1em]"
                  style={{ fontSize: "10px", fontWeight: 700 }}
                >
                  Podcast
                </span>
                <h3
                  className="text-white/50 m-0"
                  style={{ fontSize: "14px" }}
                >
                  IPPOO Talks
                </h3>
              </div>

              <Link to="/podcast" className="group block mb-6">
                <div className="flex gap-5 items-start">
                  <div className="w-[150px] h-[150px] lg:w-[180px] lg:h-[180px] shrink-0 relative overflow-hidden">
                    <ImageWithFallback
                      src={img.podcast}
                      alt="Podcast"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Play size={20} className="text-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <span className="text-[#D4B68A]" style={{ fontSize: "11px", fontWeight: 700 }}>
                      EP. 12 --- Nouveau
                    </span>
                    <h3
                      className="text-white mt-2 mb-3"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "18px",
                        lineHeight: 1.35,
                      }}
                    >
                      L'Élégance comme Philosophie de Vie
                    </h3>
                    <p
                      className="text-white/50 hidden sm:block"
                      style={{ fontSize: "13px", lineHeight: 1.6 }}
                    >
                      Comment le vêtement devient un outil de confiance et d'expression. Image de soi, rituels beauté et évolution du style.
                    </p>
                    <div
                      className="flex items-center gap-2 mt-3 text-white/40"
                      style={{ fontSize: "11px" }}
                    >
                      <Clock size={11} />
                      <span style={{ fontWeight: 700 }}>45 min</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Mini episodes */}
              <div className="space-y-3 border-t border-white/10 pt-5">
                {[
                  { ep: "11", title: "Femmes entrepreneures de la mode à Abidjan", time: "38 min" },
                  { ep: "10", title: "Le tissu africain dans la mode internationale", time: "42 min" },
                  { ep: "9", title: "Confiance en soi et coulisses des tendances", time: "35 min" },
                ].map((ep) => (
                  <Link
                    key={ep.ep}
                    to="/podcast"
                    className="group flex items-center gap-3 py-2 px-2 -mx-2"
                  >
                    <div className="w-8 h-8 flex items-center justify-center bg-white/10 shrink-0">
                      <Play size={12} className="text-white/60 ml-0.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span
                        className="text-white/40"
                        style={{ fontSize: "9px", fontWeight: 700 }}
                      >
                        EP. {ep.ep}
                      </span>
                      <h5
                        className="text-white/80 m-0 truncate"
                        style={{ fontSize: "13px" }}
                      >
                        {ep.title}
                      </h5>
                    </div>
                    <span
                      className="text-white/30 shrink-0"
                      style={{ fontSize: "10px" }}
                    >
                      {ep.time}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ HOROSCOPE ═══ */}
      <DeferredSection delay={500} fallback={<div className="h-96" />}>
        <React.Suspense fallback={<div className="h-96 flex items-center justify-center"><div className="w-8 h-8 border-2 border-[#D4523A] border-t-transparent rounded-full animate-spin" /></div>}>
          <HoroscopeSection />
        </React.Suspense>
      </DeferredSection>

      {/* ═══ MINIATURES - Blog ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <SectionHeader tag="Blog" title="Derniers Articles" to="/blog" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
          {(showMoreBlog ? blogMini : blogMini.slice(0, 6)).map((a, i) => (
            <div key={a.id}>
              <Link to={a.to} className="group block">
                <div className="overflow-hidden aspect-[4/5] mb-2.5 relative">
                  <ImageWithFallback
                    src={a.image}
                    alt={a.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0" />
                  <div className="absolute bottom-2 right-2 opacity-0">
                    <Eye size={16} className="text-white/80" />
                  </div>
                </div>
                <span
                  className="text-[#D4523A] uppercase tracking-wider"
                  style={{ fontSize: "9px", fontWeight: 700 }}
                >
                  {a.cat}
                </span>
                <h4
                  className="mt-1 m-0 line-clamp-2"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "14px",
                    lineHeight: 1.35,
                  }}
                >
                  {a.title}
                </h4>
              </Link>
            </div>
          ))}
        </div>

        {!showMoreBlog && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowMoreBlog(true)}
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-8 py-3 uppercase tracking-[0.1em]"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              Voir plus d'articles
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </section>

      {/* ═══ CONTENU PARTENAIRES ═══ */}
      <section className="bg-[#E8DCCB]/40 border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-10">
          <div className="flex items-center gap-2 mb-6">
            <span
              className="text-[#6B6355]/50 uppercase tracking-wider"
              style={{ fontSize: "9px" }}
            >
              Partenaire
            </span>
            <div className="flex-1 h-[1px] bg-black/5" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { image: img.textile, brand: "Maison Loza", title: "Quand le pr\u00eat \u00e0 porter de luxe rencontre l'h\u00e9ritage ivoirien", to: "/marques" },
              { image: img.runway, brand: "Dakar Fashion Hub", title: "5 jeunes labels africains à suivre absolument", to: "/marques" },
              { image: img.atelier, brand: "Mode Éthique", title: "Luxe artisanal : qualité, finitions et investissement réfléchi", to: "/mode-durable" },
            ].map((item, i) => (
              <div key={i}>
                <Link to={item.to} className="group block">
                  <div className="overflow-hidden aspect-[3/4] mb-3">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span
                    className="text-[#C9A84C] uppercase tracking-wider"
                    style={{ fontSize: "9px", fontWeight: 700 }}
                  >
                    {item.brand}
                  </span>
                  <h3
                    className="mt-1.5 m-0 line-clamp-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "16px",
                      lineHeight: 1.35,
                    }}
                  >
                    {item.title}
                  </h3>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRODUCTS ═══ */}
      <DeferredSection delay={300} fallback={<div className="h-96" />}>
        <React.Suspense fallback={<div className="h-96 flex items-center justify-center"><div className="w-8 h-8 border-2 border-[#D4523A] border-t-transparent rounded-full animate-spin" /></div>}>
          <ProductsSection
            seed="home"
            accentColor="#D4523A"
            title="Shopping du moment"
            subtitle="À ne pas manquer"
          />
        </React.Suspense>
      </DeferredSection>

      {/* ═══ NEWSLETTER FULL WIDTH ═══ */}
      <section className="bg-[#1A1A1A] relative overflow-hidden">
        {/* Floating portrait left */}
        <div className="hidden lg:block absolute left-4 xl:left-16 bottom-0" style={{ opacity: 0.2 }}>
          <img src={figLaughing} alt="" className="w-[200px] xl:w-[240px] h-auto" />
        </div>
        {/* Floating portrait right */}
        <div className="hidden lg:block absolute right-4 xl:right-16 bottom-0" style={{ opacity: 0.2 }}>
          <img src={figColorful} alt="" className="w-[180px] xl:w-[220px] h-auto" />
        </div>

        <div className="max-w-[700px] mx-auto px-4 py-12 lg:py-16 text-center relative z-10">
          <Sparkles size={24} className="text-[#D4B68A] mx-auto mb-4" />
          <h2
            className="text-white mt-3 mb-4 m-0"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(22px, 3vw, 30px)",
              letterSpacing: "0.03em",
            }}
          >
            Restez au cœur des tendances
          </h2>
          <p
            className="text-white/45 mb-7"
            style={{ fontSize: "14px", lineHeight: 1.7 }}
          >
            Recevez chaque semaine nos sélections mode, beauté, créateurs et
            inspirations culturelles directement dans votre boîte mail. Une expérience éditoriale complète pour avancer à votre rythme.
          </p>
          <div className="flex gap-0 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="bg-white/8 border border-white/15 border-r-0 px-5 py-3.5 flex-1 text-white placeholder-white/30"
              style={{ fontSize: "13px" }}
            />
            <button
              className="bg-[#D4523A] text-white px-6 py-3.5 uppercase tracking-[0.1em] shrink-0"
              style={{ fontSize: "12px", fontWeight: 700 }}
            >
              S'inscrire
            </button>
          </div>
        </div>
      </section>
      </>}
    </div>
  );
}

export default Home;
