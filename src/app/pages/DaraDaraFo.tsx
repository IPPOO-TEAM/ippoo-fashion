import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Shirt, Sparkles, Truck, Clock, Shield, CheckCircle, ChevronDown,
  MapPin, Star, ArrowRight, Package, CalendarDays, Phone, Users,
  Zap, Crown, Heart, ThumbsUp, Droplets, Wind, Scissors, Eye,
  ShoppingCart, Plus, Minus, X, Timer, CircleDot, ChevronRight
} from "lucide-react";
import { EditableSection } from "../components/cms/EditableSection";

const accent = "#D4523A";
const gold = "#E8A830";
const kenteStripe = "repeating-linear-gradient(90deg, #D4523A 0px, #D4523A 3px, #E8A830 3px, #E8A830 6px, #1B2A4A 6px, #1B2A4A 9px, #C8923A 9px, #C8923A 12px)";
const waxPattern = "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(212,82,58,0.04) 8px, rgba(212,82,58,0.04) 16px), repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(232,168,48,0.04) 8px, rgba(232,168,48,0.04) 16px)";
const bogolanPattern = "radial-gradient(circle at 20px 20px, rgba(212,82,58,0.06) 2px, transparent 2px), radial-gradient(circle at 40px 40px, rgba(232,168,48,0.05) 2px, transparent 2px)";

const IMG = {
  hero: "https://images.unsplash.com/photo-1697251162315-f975b77eefc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBsYXVuZHJ5JTIwc2VydmljZSUyMGNsZWFuJTIwY2xvdGhlc3xlbnwxfHx8fDE3NzQzMjU2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  ironing: "https://images.unsplash.com/photo-1625093440280-42de742a496d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbGF1bmRyeSUyMHNlcnZpY2UlMjBpcm9uaW5nJTIwY2xvdGhlcyUyMHByZXNzaW5nfGVufDF8fHx8MTc3NDMxNDQ4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  dryCleaning: "https://images.unsplash.com/photo-1561052967-61fc91e48d79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWl0JTIwamFja2V0JTIwZ2FybWVudCUyMHJhY2slMjBkcnklMjBjbGVhbmluZyUyMG9yZ2FuaXplZHxlbnwxfHx8fDE3NzQzMTQ0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  delivery: "https://images.unsplash.com/photo-1766421687400-e7e742d6f39d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZGVsaXZlcnklMjBtYW4lMjBtb3RvcmN5Y2xlJTIwdXJiYW4lMjBwYWNrYWdlfGVufDF8fHx8MTc3NDMxNDQ4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  washer: "https://images.unsplash.com/photo-1677666939395-fbeb465f80d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJvbWF0JTIwd2FzaGluZyUyMG1hY2hpbmUlMjBtb2Rlcm4lMjBjbGVhbiUyMGJyaWdodHxlbnwxfHx8fDE3NzQzMTQ0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  folded: "https://images.unsplash.com/photo-1724847885015-be191f1a47ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb2xkZWQlMjBjbGVhbiUyMGxhdW5kcnklMjBiYXNrZXQlMjB0b3dlbHMlMjBzdGFja2VkfGVufDF8fHx8MTc3NDMxNDQ4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  customer: "https://images.unsplash.com/photo-1559154352-06e29e1e11aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoYXBweSUyMGN1c3RvbWVyJTIwcmVjZWl2aW5nJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzc0MzE0NDg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  curtain: "https://images.unsplash.com/photo-1660695828374-4ff51ac9df5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWJyaWMlMjB0ZXh0aWxlJTIwY29sb3JmdWwlMjBBZnJpY2FuJTIwd2F4JTIwcGF0dGVybiUyMGNhcmV8ZW58MXx8fHwxNzc0MzE0NDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  suit: "https://images.unsplash.com/photo-1760681556225-35f9e030b6cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGVzJTIwaGFuZ2luZyUyMGRyeWluZyUyMGxpbmUlMjBBZnJpY2ElMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzQzMTQ0ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  happyCustomer: "https://images.unsplash.com/photo-1737599819881-df2553a821ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwc21pbGluZyUyMHNhdGlzZmllZCUyMHRodW1icyUyMHVwJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE0NDg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  clothesline: "https://images.unsplash.com/photo-1562173513-74124986c74e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBoYW5naW5nJTIwbGF1bmRyeSUyMGNsb3RoZXNsaW5lJTIwY29sb3JmdWx8ZW58MXx8fHwxNzc0MzE1NTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  waxDrying: "https://images.unsplash.com/photo-1664151099464-8b5fc8fb662d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMEFmcmljYW4lMjBmYWJyaWMlMjB3YXglMjBjbG90aCUyMGRyeWluZyUyMHN1bmxpZ2h0fGVufDF8fHx8MTc3NDMxNTUzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  marketTextile: "https://images.unsplash.com/photo-1692481642554-b5de141ece11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbWFya2V0JTIwdGV4dGlsZSUyMGNvbG9yZnVsJTIwZ2FybWVudHMlMjBkaXNwbGF5fGVufDF8fHx8MTc3NDMxNTUzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  handwash: "https://images.unsplash.com/photo-1765994617009-362e42435ef6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbGF1bmRyeSUyMGJhc2luJTIwaGFuZHdhc2glMjBjbG90aGVzJTIwb3V0ZG9vciUyMHZpbGxhZ2V8ZW58MXx8fHwxNzc0MzE1NTM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  waxStack: "https://images.unsplash.com/photo-1655682604476-96976c1917fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGZvbGRlZCUyMGNvbG9yZnVsJTIwQWZyaWNhbiUyMHdheCUyMGZhYnJpYyUyMHN0YWNrfGVufDF8fHx8MTc3NDMxNTUzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  steamIron: "https://images.unsplash.com/photo-1709887089306-9caeb4aad282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhbSUyMGlyb24lMjBwcmVzc2luZyUyMHdoaXRlJTIwc2hpcnQlMjBwcm9mZXNzaW9uYWwlMjBsYXVuZHJ5fGVufDF8fHx8MTc3NDMxNTU0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  tailor: "https://images.unsplash.com/photo-1687422808289-e721259c9eb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGFpbG9yJTIwc2V3aW5nJTIwbWFjaGluZSUyMHdvcmtzaG9wJTIwZmFicmljfGVufDF8fHx8MTc3NDMxNTU0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  hangingColors: "https://images.unsplash.com/photo-1717064153056-84b0e7c8bf15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGNsb3RoZXMlMjBoYW5naW5nJTIwcm9wZSUyMEFmcmljYSUyMHN1bnNoaW5lfGVufDF8fHx8MTc3NDMxNTU0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  garmentRack: "https://images.unsplash.com/photo-1632195217465-4f334314762f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJtZW50JTIwcmFjayUyMG9yZ2FuaXplZCUyMGNsZWFuJTIwc2hpcnRzJTIwaGFuZ2Vyc3xlbnwxfHx8fDE3NzQzMTU1NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  boubou: "https://images.unsplash.com/photo-1629160477511-e5e730a661ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYm91Ym91JTIwYWdiYWRhJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0MzE1NTQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  soap: "https://images.unsplash.com/photo-1762333261616-03981f734de1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJ5JTIwZGV0ZXJnZW50JTIwc29hcCUyMGJ1YmJsZXMlMjBjbGVhbiUyMHdoaXRlfGVufDF8fHx8MTc3NDMxNTU0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  basketHead: "https://images.unsplash.com/photo-1705723117316-4a72ee4767c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBjYXJyeWluZyUyMGJhc2tldCUyMGhlYWQlMjB2aWxsYWdlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzc0MzE1NTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  yardDrying: "https://images.unsplash.com/photo-1712473048969-072149060156?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGVzbGluZSUyMGRyeWluZyUyMHlhcmQlMjBBZnJpY2ElMjBuZWlnaGJvcmhvb2R8ZW58MXx8fHwxNzc0MzE1NTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  indigoDye: "https://images.unsplash.com/photo-1748102370945-b6cacc03cc04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwaW5kaWdvJTIwZHllJTIwZmFicmljJTIwdGV4dGlsZSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDMxNTU0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  elegantMan: "https://images.unsplash.com/photo-1681011297636-bcb4d50e5073?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMG1hbiUyMHN1aXQlMjB3ZWxsJTIwZHJlc3NlZCUyMGVsZWdhbnQlMjBBZnJpY2FufGVufDF8fHx8MTc3NDMxNTU0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  waxRolls: "https://images.unsplash.com/photo-1768212565426-58b089b6386d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd2F4JTIwcHJpbnQlMjBmYWJyaWMlMjByb2xscyUyMGNvbG9yZnVsJTIwbWFya2V0fGVufDF8fHx8MTc3NDMxNTU0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

/* ─── Services ─── */
const services = [
  {
    icon: Droplets, title: "Blanchisserie / Lavage", image: IMG.washer, color: accent,
    items: [
      { name: "Lavage simple", desc: "V&ecirc;tements du quotidien, lin, coton." },
      { name: "Lavage + repassage", desc: "Service complet : lavage, s&eacute;chage et repassage soign&eacute;." },
      { name: "Lavage sp&eacute;cial", desc: "Tissus d&eacute;licats, uniformes, linge h&ocirc;telier, articles fragiles." },
    ],
  },
  {
    icon: Wind, title: "Repassage uniquement", image: IMG.ironing, color: gold,
    items: [
      { name: "Repassage standard", desc: "Chemises, pantalons, jupes, robes du quotidien." },
      { name: "Repassage d&eacute;licat", desc: "Soie, satin, dentelle et tissus sensibles &agrave; la chaleur." },
      { name: "Repassage professionnel", desc: "Costumes, tailleurs et pi&egrave;ces formelles." },
    ],
  },
  {
    icon: Sparkles, title: "Nettoyage &agrave; sec", image: IMG.dryCleaning, color: accent,
    items: [
      { name: "V&ecirc;tements courants", desc: "Costumes, manteaux, vestes structur&eacute;es." },
      { name: "Pi&egrave;ces d&eacute;licates", desc: "Soie, cachemire, laine fine, broderies." },
      { name: "Articles sp&eacute;ciaux", desc: "Robes de soir&eacute;e, wax haut de gamme, tenues de c&eacute;r&eacute;monie." },
    ],
  },
  {
    icon: Scissors, title: "Entretien sp&eacute;cialis&eacute;", image: IMG.curtain, color: gold,
    items: [
      { name: "Rideaux &amp; voilages", desc: "Nettoyage, d&eacute;crochage et repose en option." },
      { name: "Tapis &amp; moquettes", desc: "Nettoyage en profondeur, d&eacute;tachage, d&eacute;sodorisation." },
      { name: "Cuir &amp; daim", desc: "Traitement sp&eacute;cifique, nourrissage, restauration de couleur." },
      { name: "Costumes &amp; robes", desc: "Entretien premium pour v&ecirc;tements de valeur." },
    ],
  },
];

/* ─── Pricing ─── */
const pricingItems = [
  { article: "Chemise", lavage: "500", lavageRepassage: "800", sec: "1 200" },
  { article: "Pantalon", lavage: "600", lavageRepassage: "900", sec: "1 500" },
  { article: "Robe simple", lavage: "800", lavageRepassage: "1 200", sec: "1 800" },
  { article: "Robe de soir&eacute;e", lavage: "&mdash;", lavageRepassage: "&mdash;", sec: "3 500" },
  { article: "Costume (2 pi&egrave;ces)", lavage: "&mdash;", lavageRepassage: "2 000", sec: "3 000" },
  { article: "Boubou", lavage: "1 000", lavageRepassage: "1 500", sec: "2 500" },
  { article: "Rideau (par m&egrave;tre)", lavage: "800", lavageRepassage: "1 200", sec: "2 000" },
  { article: "Drap (lit double)", lavage: "1 000", lavageRepassage: "1 500", sec: "&mdash;" },
];

const forfaits = [
  { name: "Essentiel", price: "7 500", period: "/ semaine", items: ["Jusqu'&agrave; 10 pi&egrave;ces", "Lavage + repassage", "Retrait &amp; livraison inclus", "D&eacute;lai 48h"], highlight: false },
  { name: "Confort", price: "25 000", period: "/ mois", items: ["Jusqu'&agrave; 40 pi&egrave;ces", "Lavage + repassage", "Nettoyage &agrave; sec (5 pi&egrave;ces)", "Retrait &amp; livraison inclus", "D&eacute;lai 24h", "Support prioritaire"], highlight: true },
  { name: "Entreprise", price: "Sur devis", period: "", items: ["Volume illimit&eacute;", "Tous services inclus", "Facturation mensuelle", "Livreur d&eacute;di&eacute;", "Service express 12h", "Compte gestionnaire"], highlight: false },
];

/* ─── Tracking steps ─── */
const trackingSteps = [
  { icon: Package, label: "En cours de collecte", color: accent, active: true },
  { icon: Droplets, label: "En lavage", color: gold, active: true },
  { icon: Wind, label: "En repassage", color: accent, active: true },
  { icon: CheckCircle, label: "Pr&ecirc;t &agrave; livrer", color: gold, active: false },
  { icon: Truck, label: "Livr&eacute;", color: "#22C55E", active: false },
];

/* ─── Testimonials ─── */
const testimonials = [
  { name: "Mariam T.", city: "Abidjan", text: "DaraDaraFo a transform&eacute; ma semaine. Plus besoin de passer des heures &agrave; repasser le week-end. Service rapide, linge impeccable !", stars: 5 },
  { name: "Ousmane K.", city: "Dakar", text: "Le nettoyage &agrave; sec de mes costumes est parfait. Livraison ponctuelle et prix tr&egrave;s comp&eacute;titifs en FCFA.", stars: 5 },
  { name: "Aisha B.", city: "Bamako", text: "J'utilise le forfait Confort depuis 3 mois. Plus de stress le matin pour trouver une chemise bien repass&eacute;e !", stars: 4 },
];

/* ─── Zones ─── */
const zones = ["Abidjan", "Dakar", "Bamako", "Cotonou", "Lom&eacute;", "Ouagadougou", "Conakry", "Douala"];

/* ─── FAQ ─── */
const faqItems = [
  { q: "Comment passer une commande ?", a: "S&eacute;lectionnez vos articles, choisissez le service souhait&eacute;, planifiez le retrait &agrave; domicile et validez. Un livreur viendra r&eacute;cup&eacute;rer votre linge &agrave; l'heure convenue." },
  { q: "Quels sont les d&eacute;lais de traitement ?", a: "Service standard : 48h. Service express : 24h. Service ultra-express : 12h (disponible pour les abonnements Entreprise)." },
  { q: "Comment fonctionne la livraison ?", a: "Nous proposons le retrait et la livraison &agrave; domicile dans toutes les zones desservies. Les frais d&eacute;pendent de la distance et sont affich&eacute;s avant validation." },
  { q: "Mes v&ecirc;tements sont-ils assur&eacute;s ?", a: "Oui, chaque article est r&eacute;f&eacute;renc&eacute; et assur&eacute;. En cas de dommage, nous proposons une compensation ou un remplacement." },
  { q: "Puis-je suivre ma commande en temps r&eacute;el ?", a: "Oui, gr&acirc;ce &agrave; notre syst&egrave;me de tracking int&eacute;gr&eacute;, vous suivez l'&eacute;tat de votre commande du retrait &agrave; la livraison." },
  { q: "Les forfaits sont-ils sans engagement ?", a: "Oui, vous pouvez r&eacute;silier ou modifier votre forfait &agrave; tout moment. Aucun engagement de dur&eacute;e." },
];

/* ─── Components ─── */
function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = React.useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.06 }}
      className="rounded-xl overflow-hidden" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 text-left">
        <span style={{ fontSize: "14px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: question }} />
        <ChevronDown size={18} color="#6B6355" className="flex-shrink-0 ml-3 transition-transform duration-300" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }} />
      </button>
      {open && (
        <div className="px-5 pb-4">
          <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: answer }} />
        </div>
      )}
    </motion.div>
  );
}

/* ─── ORDER SYSTEM COMPONENT ─── */
function OrderSystem() {
  const [cart, setCart] = React.useState<{ name: string; service: string; qty: number; price: number }[]>([]);
  const [step, setStep] = React.useState(1);
  const [pickupDate, setPickupDate] = React.useState("");
  const [pickupTime, setPickupTime] = React.useState("");
  const [address, setAddress] = React.useState("");

  const orderItems = [
    { name: "Chemise", services: [{ label: "Lavage", price: 500 }, { label: "Lavage + repassage", price: 800 }, { label: "Nettoyage &agrave; sec", price: 1200 }] },
    { name: "Pantalon", services: [{ label: "Lavage", price: 600 }, { label: "Lavage + repassage", price: 900 }, { label: "Nettoyage &agrave; sec", price: 1500 }] },
    { name: "Robe", services: [{ label: "Lavage", price: 800 }, { label: "Lavage + repassage", price: 1200 }, { label: "Nettoyage &agrave; sec", price: 1800 }] },
    { name: "Costume", services: [{ label: "Lavage + repassage", price: 2000 }, { label: "Nettoyage &agrave; sec", price: 3000 }] },
    { name: "Boubou", services: [{ label: "Lavage", price: 1000 }, { label: "Lavage + repassage", price: 1500 }, { label: "Nettoyage &agrave; sec", price: 2500 }] },
    { name: "Drap", services: [{ label: "Lavage", price: 1000 }, { label: "Lavage + repassage", price: 1500 }] },
  ];

  const addToCart = (name: string, serviceLabel: string, price: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === name && i.service === serviceLabel);
      if (existing) return prev.map(i => i.name === name && i.service === serviceLabel ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { name, service: serviceLabel, qty: 1, price }];
    });
  };

  const removeFromCart = (name: string, service: string) => {
    setCart(prev => prev.filter(i => !(i.name === name && i.service === service)));
  };

  const updateQty = (name: string, service: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.name === name && i.service === service) {
        const newQty = i.qty + delta;
        return newQty > 0 ? { ...i, qty: newQty } : i;
      }
      return i;
    }).filter(i => i.qty > 0));
  };

  const total = cart.reduce((a, i) => a + i.price * i.qty, 0);

  return (
    <section style={{ backgroundColor: "#FFFFFF" }}>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
            <span dangerouslySetInnerHTML={{ __html: "Commandez en " }} />
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "quelques clics" }} />
          </h2>
        </motion.div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[{ n: 1, label: "Articles" }, { n: 2, label: "Panier" }, { n: 3, label: "Retrait" }, { n: 4, label: "Confirmation" }].map((s, i) => (
            <React.Fragment key={s.n}>
              {i > 0 && <div className="w-8 h-px" style={{ backgroundColor: step >= s.n ? accent : "#E8E2D8" }} />}
              <button onClick={() => setStep(s.n)} className="flex items-center gap-2">
                <div className="rounded-full w-8 h-8 flex items-center justify-center" style={{ backgroundColor: step >= s.n ? accent : "#FAF8F5", color: step >= s.n ? "#FFF" : "#9B9285", fontSize: "12px", fontWeight: 700, border: step >= s.n ? "none" : "1px solid #E8E2D8" }}>{s.n}</div>
                <span className="hidden sm:inline" style={{ fontSize: "11px", color: step >= s.n ? "#1A1A1A" : "#9B9285", fontWeight: step === s.n ? 700 : 400 }}>{s.label}</span>
              </button>
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Select articles */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {orderItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="rounded-xl p-5" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Shirt size={16} color={accent} />
                  <span style={{ fontSize: "14px", color: "#1A1A1A", fontWeight: 600 }}>{item.name}</span>
                </div>
                <div className="space-y-2">
                  {item.services.map((svc, si) => (
                    <button key={si} onClick={() => addToCart(item.name, svc.label, svc.price)}
                      className="w-full flex items-center justify-between rounded-lg px-3 py-2 hover:bg-white transition-colors" style={{ border: "1px solid #E8E2D8" }}>
                      <span style={{ fontSize: "11px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: svc.label }} />
                      <div className="flex items-center gap-2">
                        <span style={{ fontSize: "12px", color: accent, fontWeight: 700 }}>{svc.price.toLocaleString()} FCFA</span>
                        <Plus size={14} color={accent} />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Step 2: Cart */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto">
            {cart.length === 0 ? (
              <div className="text-center py-12" style={{ color: "#9B9285", fontSize: "14px" }}>
                <ShoppingCart size={40} className="mx-auto mb-3 opacity-30" />
                <p dangerouslySetInnerHTML={{ __html: "Votre panier est vide. Ajoutez des articles &agrave; l'&eacute;tape pr&eacute;c&eacute;dente." }} />
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map((item, i) => (
                  <div key={i} className="rounded-xl px-5 py-4 flex items-center justify-between" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                    <div>
                      <span style={{ fontSize: "14px", color: "#1A1A1A" }}>{item.name}</span>
                      <span className="block" style={{ fontSize: "11px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: item.service }} />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQty(item.name, item.service, -1)} className="rounded-full w-6 h-6 flex items-center justify-center" style={{ border: "1px solid #E8E2D8" }}>
                          <Minus size={12} color="#6B6355" />
                        </button>
                        <span style={{ fontSize: "13px", color: "#1A1A1A", minWidth: "20px", textAlign: "center" as const }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.name, item.service, 1)} className="rounded-full w-6 h-6 flex items-center justify-center" style={{ border: "1px solid #E8E2D8" }}>
                          <Plus size={12} color="#6B6355" />
                        </button>
                      </div>
                      <span style={{ fontSize: "13px", color: accent, fontWeight: 700, minWidth: "80px", textAlign: "right" as const }}>{(item.price * item.qty).toLocaleString()} FCFA</span>
                      <button onClick={() => removeFromCart(item.name, item.service)}>
                        <X size={14} color="#9B9285" />
                      </button>
                    </div>
                  </div>
                ))}
                <div className="rounded-xl px-5 py-4 flex items-center justify-between" style={{ backgroundColor: "#1A1A1A" }}>
                  <span className="text-white" style={{ fontSize: "14px" }}>Total</span>
                  <span style={{ fontSize: "18px", color: gold, fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>{total.toLocaleString()} FCFA</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Pickup */}
        {step === 3 && (
          <div className="max-w-lg mx-auto rounded-2xl p-6 lg:p-8" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
            <h3 className="mb-6" style={{ fontSize: "16px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Planifier le retrait" }} />
            <div className="space-y-4">
              <div>
                <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "Date de retrait" }} />
                <input type="date" value={pickupDate} onChange={e => setPickupDate(e.target.value)} className="w-full mt-1.5 px-4 py-2.5 rounded-lg outline-none" style={{ fontSize: "13px", border: "1px solid #E8E2D8" }} />
              </div>
              <div>
                <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "Cr&eacute;neau horaire" }} />
                <select value={pickupTime} onChange={e => setPickupTime(e.target.value)} className="w-full mt-1.5 px-4 py-2.5 rounded-lg outline-none" style={{ fontSize: "13px", border: "1px solid #E8E2D8" }}>
                  <option value="">Choisir un horaire</option>
                  <option value="8h-10h">08h - 10h</option>
                  <option value="10h-12h">10h - 12h</option>
                  <option value="14h-16h">14h - 16h</option>
                  <option value="16h-18h">16h - 18h</option>
                  <option value="18h-20h">18h - 20h</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Adresse</label>
                <input type="text" value={address} onChange={e => setAddress(e.target.value)} placeholder="Votre adresse de retrait" className="w-full mt-1.5 px-4 py-2.5 rounded-lg outline-none" style={{ fontSize: "13px", border: "1px solid #E8E2D8" }} />
              </div>
              <div>
                <label style={{ fontSize: "11px", color: "#9B9285", textTransform: "uppercase" as const, letterSpacing: "0.08em" }} dangerouslySetInnerHTML={{ __html: "T&eacute;l&eacute;phone" }} />
                <input type="tel" placeholder="+225 XX XX XX XX" className="w-full mt-1.5 px-4 py-2.5 rounded-lg outline-none" style={{ fontSize: "13px", border: "1px solid #E8E2D8" }} />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <div className="max-w-lg mx-auto text-center rounded-2xl p-8" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
            <div className="rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${accent}12` }}>
              <CheckCircle size={32} color={accent} />
            </div>
            <h3 className="mb-2" style={{ fontSize: "18px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Commande confirm&eacute;e !" }} />
            <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: "Votre demande de retrait a &eacute;t&eacute; enregistr&eacute;e. Un livreur viendra r&eacute;cup&eacute;rer votre linge &agrave; l'heure convenue. Vous recevrez une confirmation par SMS." }} />
            <div className="mt-6 rounded-xl p-4" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
              <div className="flex justify-between mb-2">
                <span style={{ fontSize: "12px", color: "#9B9285" }}>Articles</span>
                <span style={{ fontSize: "12px", color: "#1A1A1A" }}>{cart.reduce((a, i) => a + i.qty, 0)} articles</span>
              </div>
              <div className="flex justify-between">
                <span style={{ fontSize: "12px", color: "#9B9285" }}>Total</span>
                <span style={{ fontSize: "14px", color: accent, fontWeight: 700 }}>{total.toLocaleString()} FCFA</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-center gap-3 mt-8">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="rounded-full px-6 py-2.5" style={{ fontSize: "12px", fontWeight: 600, border: `1px solid ${accent}`, color: accent }} dangerouslySetInnerHTML={{ __html: "Pr&eacute;c&eacute;dent" }} />
          )}
          {step < 4 && (
            <button onClick={() => setStep(step + 1)} className="rounded-full px-6 py-2.5 text-white" style={{ fontSize: "12px", fontWeight: 600, backgroundColor: accent }}>
              {step === 3 ? "Confirmer" : "Suivant"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════ */
export function DaraDaraFo() {
  const [activeService, setActiveService] = React.useState(0);

  return (
    <div style={{ backgroundColor: "#FAF8F5" }}>
      <EditableSection pageId="daradarafo" slotId="hero" />
      {/* Breadcrumb */}
      <div className="border-b border-black/5" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2" style={{ fontSize: "11px", color: "#6B6355" }}>
          <Link to="/" className="hover:text-[#D4523A] transition-colors">Accueil</Link>
          <span>/</span>
          <span style={{ color: "#1A1A1A" }}>DaraDaraFo</span>
        </div>
      </div>

      {/* ── HERO ── */}
      <div className="relative overflow-hidden" style={{ minHeight: "420px" }}>
        <ImageWithFallback src={IMG.hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "repeating-linear-gradient(60deg, transparent, transparent 30px, rgba(232,168,48,0.2) 30px, rgba(232,168,48,0.2) 31px)", backgroundSize: "60px 60px" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-end" style={{ minHeight: "420px", paddingBottom: "48px" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-2 mb-4">
              
              
            </div>
            <h1 className="text-white mb-4" style={{ fontSize: "clamp(28px, 5vw, 48px)", fontFamily: "'Playfair Display', serif" }}>
              <span>Votre linge, </span>
              <span style={{ color: gold }}>notre excellence</span>
            </h1>
            <p className="text-white/80 max-w-2xl" style={{ fontSize: "clamp(14px, 2vw, 17px)", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "DaraDaraFo, c'est la blanchisserie nouvelle g&eacute;n&eacute;ration par IPPOO FASHION. Lavage, repassage, nettoyage &agrave; sec, entretien sp&eacute;cialis&eacute;. Retrait et livraison &agrave; domicile. Qualit&eacute; professionnelle." }} />
            <div className="flex flex-wrap gap-3 mt-6">
              <button className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 600 }}>
                <ShoppingCart size={16} />
                Commander maintenant
              </button>
              <button className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ fontSize: "13px", border: "1px solid rgba(255,255,255,0.3)" }}>
                <span dangerouslySetInnerHTML={{ __html: "Cr&eacute;er un compte" }} />
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── GALERIE HERO : BLANCHISSERIE AFRICAINE ── */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[
              { src: IMG.clothesline, label: "S&eacute;chage en plein air", aspect: "aspect-[3/4]" },
              { src: IMG.steamIron, label: "Repassage professionnel", aspect: "aspect-square" },
              { src: IMG.waxDrying, label: "Tissus wax au soleil", aspect: "aspect-[3/4]" },
              { src: IMG.garmentRack, label: "Portant organis&eacute;", aspect: "aspect-square" },
              { src: IMG.boubou, label: "Boubous &amp; agbadas", aspect: "aspect-square" },
              { src: IMG.handwash, label: "Lavage traditionnel", aspect: "aspect-[3/4]" },
              { src: IMG.elegantMan, label: "Costumes impeccables", aspect: "aspect-square" },
              { src: IMG.hangingColors, label: "Couleurs d'Afrique", aspect: "aspect-[3/4]" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`relative overflow-hidden group ${item.aspect}`}
              >
                <ImageWithFallback src={item.src} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-white" style={{ fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: item.label }} />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-6">
            <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "De la corde &agrave; linge traditionnelle aux &eacute;quipements modernes &mdash; DaraDaraFo allie savoir-faire africain et technologie professionnelle." }} />
          </div>
        </div>
      </section>

      {/* ── AVANTAGES (3 pillars) ── */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Zap, title: "Rapidit&eacute;", desc: "Service express 24h. Votre linge trait&eacute; et livr&eacute; rapidement.", color: accent },
            { icon: Sparkles, title: "Qualit&eacute; professionnelle", desc: "Produits premium, &eacute;quipements modernes, finitions impeccables.", color: gold },
            { icon: Truck, title: "Livraison &agrave; domicile", desc: "Retrait et livraison gratuits dans toutes les zones desservies.", color: accent },
          ].map((a, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-2xl p-6 text-center" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
              <div className="rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${a.color}14` }}>
                <a.icon size={22} color={a.color} />
              </div>
              <h3 className="mb-1" style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: a.title }} />
              <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: a.desc }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full mt-12" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── FONCTIONNEMENT (4 étapes) ── */}
      <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Comment " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "&ccedil;a marche" }} />
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Commandez en ligne", desc: "S&eacute;lectionnez vos articles, le type de service souhait&eacute; et planifiez le retrait.", icon: ShoppingCart },
              { step: "02", title: "Nous r&eacute;cup&eacute;rons", desc: "Un livreur passe chez vous &agrave; l'heure convenue pour r&eacute;cup&eacute;rer votre linge.", icon: Package },
              { step: "03", title: "Traitement expert", desc: "Lavage, repassage ou nettoyage &agrave; sec dans nos ateliers avec des produits premium.", icon: Sparkles },
              { step: "04", title: "Livr&eacute; chez vous", desc: "Votre linge impeccable est livr&eacute; &agrave; votre porte, soigneusement emball&eacute;.", icon: Truck },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center">
                <div className="rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: accent }}>
                  <s.icon size={22} color="#FFFFFF" />
                </div>
                <span style={{ fontSize: "11px", color: gold, fontWeight: 700 }}>{s.step}</span>
                <h3 className="mb-2 mt-1" style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: s.title }} />
                <p style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: s.desc }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── BANDEAU PHOTO : AVANT / APR&Egrave;S ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "280px" }}>
        <ImageWithFallback src={IMG.yardDrying} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(26,26,26,0.85) 0%, rgba(26,26,26,0.4) 50%, rgba(212,82,58,0.3) 100%)" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              
              <h2 className="text-white mb-3" style={{ fontSize: "clamp(20px, 3vw, 30px)", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Du lavage &agrave; la main au pressing professionnel" }} />
              <p className="text-white/70" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "En Afrique, le soin du linge est un art ancestral. DaraDaraFo modernise cette tradition en offrant un service de blanchisserie premium qui respecte chaque fibre, chaque teinture, chaque tissu." }} />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="grid grid-cols-3 gap-3">
              {[
                { src: IMG.waxStack, label: "Wax pli&eacute;" },
                { src: IMG.soap, label: "Produits premium" },
                { src: IMG.tailor, label: "Couture &amp; r&eacute;paration" },
              ].map((item, i) => (
                <div key={i} className="relative overflow-hidden rounded-xl aspect-[3/4]">
                  <ImageWithFallback src={item.src} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-2 left-2 text-white" style={{ fontSize: "9px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: item.label }} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── SERVICES ── */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Des services pour " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "tous vos besoins" }} />
            </h2>
          </motion.div>

          {/* Service tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {services.map((s, i) => (
              <button key={i} onClick={() => setActiveService(i)}
                className="rounded-full px-4 py-2 transition-colors" style={{
                  fontSize: "11px", fontWeight: 700,
                  backgroundColor: activeService === i ? accent : "transparent",
                  color: activeService === i ? "#FFF" : "#6B6355",
                  border: `1px solid ${activeService === i ? accent : "#E8E2D8"}`,
                }} dangerouslySetInnerHTML={{ __html: s.title }} />
            ))}
          </div>

          {/* Active service detail */}
          <motion.div key={activeService} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="rounded-3xl overflow-hidden" style={{ border: "1px solid #E8E2D8" }}>
              <div className="relative" style={{ height: "350px" }}>
                <ImageWithFallback src={services[activeService].image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="rounded-full w-10 h-10 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
                    {React.createElement(services[activeService].icon, { size: 20, color: "#FFFFFF" })}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="mb-4" style={{ fontSize: "20px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: services[activeService].title }} />
              <div className="space-y-3">
                {services[activeService].items.map((item, i) => (
                  <div key={i} className="rounded-xl p-4 flex gap-3" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                    <CheckCircle size={16} color={services[activeService].color} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 style={{ fontSize: "13px", color: "#1A1A1A", marginBottom: "2px" }} dangerouslySetInnerHTML={{ __html: item.name }} />
                      <p style={{ fontSize: "11.5px", color: "#6B6355", lineHeight: 1.55 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── TARIFS ── */}
      <section className="relative overflow-hidden" style={{ backgroundImage: waxPattern, backgroundSize: "32px 32px", backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Tarifs " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "transparents" }} />
            </h2>
            
          </motion.div>

          {/* Price table */}
          <div className="overflow-x-auto mb-12">
            <table className="w-full max-w-3xl mx-auto rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
              <thead>
                <tr style={{ backgroundColor: "#1A1A1A" }}>
                  <th className="px-5 py-3 text-left text-white" style={{ fontSize: "11px", fontWeight: 700 }}>Article</th>
                  <th className="px-5 py-3 text-center text-white" style={{ fontSize: "11px", fontWeight: 700 }}>Lavage</th>
                  <th className="px-5 py-3 text-center text-white" style={{ fontSize: "11px", fontWeight: 700 }}>Lavage + Repass.</th>
                  <th className="px-5 py-3 text-center text-white" style={{ fontSize: "11px", fontWeight: 700 }} dangerouslySetInnerHTML={{ __html: "Nett. &agrave; sec" }} />
                </tr>
              </thead>
              <tbody>
                {pricingItems.map((p, i) => (
                  <tr key={i} style={{ borderTop: "1px solid #F0EBE3" }}>
                    <td className="px-5 py-3" style={{ fontSize: "13px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: p.article }} />
                    <td className="px-5 py-3 text-center" style={{ fontSize: "12px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: p.lavage }} />
                    <td className="px-5 py-3 text-center" style={{ fontSize: "12px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: p.lavageRepassage }} />
                    <td className="px-5 py-3 text-center" style={{ fontSize: "12px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: p.sec }} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Options supplémentaires */}
          <div className="max-w-3xl mx-auto mb-12">
            <h3 className="mb-4 text-center" style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Options suppl&eacute;mentaires" }} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "Express 24h", price: "+500 FCFA", icon: Timer },
                { label: "Parfum textile premium", price: "+300 FCFA", icon: Sparkles },
                { label: "Emballage individuel", price: "+200 FCFA", icon: Package },
                { label: "Tarification au kg", price: "2 000 FCFA/kg", icon: CircleDot },
              ].map((opt, i) => (
                <div key={i} className="rounded-xl px-4 py-3 flex items-center justify-between" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
                  <div className="flex items-center gap-2">
                    <opt.icon size={14} color={gold} />
                    <span style={{ fontSize: "12px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: opt.label }} />
                  </div>
                  <span style={{ fontSize: "12px", color: accent, fontWeight: 700 }}>{opt.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Forfaits */}
          <h3 className="mb-6 text-center" style={{ fontSize: "18px", color: "#1A1A1A" }}>Forfaits</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {forfaits.map((plan, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-6 flex flex-col relative" style={{
                  backgroundColor: plan.highlight ? "#1A1A1A" : "#FFFFFF",
                  border: plan.highlight ? `2px solid ${gold}` : "1px solid #E8E2D8",
                }}>
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-white" style={{ backgroundColor: gold, fontSize: "10px", fontWeight: 700 }}>Populaire</span>
                )}
                <h4 style={{ fontSize: "18px", color: plan.highlight ? "#FFF" : "#1A1A1A" }}>{plan.name}</h4>
                <div className="mt-2 flex items-baseline gap-1 mb-5">
                  <span style={{ fontSize: "clamp(24px, 3vw, 32px)", color: plan.highlight ? gold : accent, fontFamily: "'Playfair Display', serif" }}>{plan.price}</span>
                  <span style={{ fontSize: "12px", color: plan.highlight ? "rgba(255,255,255,0.5)" : "#9B9285" }}> FCFA {plan.period}</span>
                </div>
                <ul className="space-y-2 flex-1">
                  {plan.items.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2">
                      <CheckCircle size={14} color={plan.highlight ? gold : accent} className="mt-0.5 flex-shrink-0" />
                      <span style={{ fontSize: "12px", color: plan.highlight ? "rgba(255,255,255,0.8)" : "#6B6355", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: f }} />
                    </li>
                  ))}
                </ul>
                <button className="mt-5 w-full rounded-lg py-3 transition-opacity hover:opacity-90" style={{
                  fontSize: "12px", fontWeight: 700,
                  backgroundColor: plan.highlight ? gold : "transparent",
                  color: plan.highlight ? "#1A1A1A" : accent,
                  border: plan.highlight ? "none" : `1px solid ${accent}`,
                }}>Choisir</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── MOSAÏQUE : NOS SAVOIR-FAIRE ── */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Le soin du linge, " }} />
              <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "notre fiert&eacute;" }} />
            </h2>
          </motion.div>

          {/* Mosaïque asymétrique */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 auto-rows-[160px] lg:auto-rows-[200px]">
            {[
              { src: IMG.basketHead, span: "col-span-1 row-span-2", label: "Transport traditionnel" },
              { src: IMG.washer, span: "col-span-1 row-span-1", label: "Machines modernes" },
              { src: IMG.indigoDye, span: "col-span-1 row-span-1", label: "Teinture indigo" },
              { src: IMG.marketTextile, span: "col-span-2 row-span-1", label: "March&eacute; textile africain" },
              { src: IMG.waxRolls, span: "col-span-1 row-span-2", label: "Rouleaux de wax" },
              { src: IMG.ironing, span: "col-span-1 row-span-1", label: "Repassage soign&eacute;" },
              { src: IMG.clothesline, span: "col-span-1 row-span-1", label: "Corde &agrave; linge" },
              { src: IMG.customer, span: "col-span-2 row-span-1", label: "Clientes satisfaites" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`relative overflow-hidden group rounded-xl ${item.span}`}
              >
                <ImageWithFallback src={item.src} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── SYSTÈME DE COMMANDE ── */}
      <OrderSystem />

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── SUIVI DE COMMANDE (Tracking) ── */}
      <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
        
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── LIVRAISON ── */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              
              <h2 className="mb-4" style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
                <span dangerouslySetInnerHTML={{ __html: "Livraison " }} />
                <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "&agrave; domicile" }} />
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Truck, title: "Retrait &amp; livraison", desc: "Nous venons chercher votre linge et le ramenons propre et repass&eacute; &agrave; votre porte." },
                  { icon: MapPin, title: "Zones couvertes", desc: "Service disponible dans 8 grandes villes d'Afrique de l'Ouest. Extension en cours." },
                  { icon: Clock, title: "D&eacute;lais", desc: "Standard 48h, Express 24h, Ultra-express 12h (forfait Entreprise)." },
                  { icon: CalendarDays, title: "Frais de d&eacute;placement", desc: "Gratuit dans un rayon de 5 km. Au-del&agrave;, frais calcul&eacute;s &agrave; la commande." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="rounded-lg w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}10` }}>
                      <item.icon size={16} color={accent} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "13px", color: "#1A1A1A", marginBottom: "2px" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                      <p style={{ fontSize: "11.5px", color: "#6B6355", lineHeight: 1.55 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="rounded-3xl overflow-hidden" style={{ border: "1px solid #E8E2D8" }}>
              
            </motion.div>
          </div>

          {/* Zones */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-10 rounded-2xl p-6" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
            <h3 className="mb-4" style={{ fontSize: "14px", color: "#1A1A1A" }}>Zones desservies</h3>
            <div className="flex flex-wrap gap-2">
              {zones.map((z, i) => (
                <span key={i} className="rounded-full px-4 py-1.5 flex items-center gap-1.5" style={{ fontSize: "11px", color: "#6B6355", backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
                  <MapPin size={10} color={accent} />
                  <span dangerouslySetInnerHTML={{ __html: z }} />
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── TESTIMONIALS ── */}
      <section className="relative overflow-hidden" style={{ backgroundImage: bogolanPattern, backgroundSize: "60px 60px", backgroundColor: "#FAF8F5" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Ils font confiance &agrave; " }} />
              <span style={{ color: accent }}>DaraDaraFo</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-6" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D8" }}>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star key={si} size={14} color={gold} fill={gold} />
                  ))}
                </div>
                <p className="mb-4" style={{ fontSize: "13px", color: "#6B6355", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: t.text }} />
                <div className="flex items-center gap-2">
                  <div className="rounded-full w-8 h-8 flex items-center justify-center" style={{ backgroundColor: `${accent}12` }}>
                    <Users size={14} color={accent} />
                  </div>
                  <div>
                    <span style={{ fontSize: "12px", color: "#1A1A1A" }}>{t.name}</span>
                    <div className="flex items-center gap-1">
                      <MapPin size={9} color={gold} />
                      <span style={{ fontSize: "10px", color: "#9B9285" }}>{t.city}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── V&Ecirc;TEMENTS QUE NOUS ENTRETENONS ── */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
              <span dangerouslySetInnerHTML={{ __html: "Chaque tissu m&eacute;rite un soin " }} />
              <span style={{ color: accent }}>expert</span>
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ color: "#6B6355", fontSize: "13px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Du boubou en basin brod&eacute; au costume de c&eacute;r&eacute;monie, en passant par les tissus wax et les v&ecirc;tements du quotidien &mdash; nous savons comment traiter chaque pi&egrave;ce." }} />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { src: IMG.boubou, title: "Boubous &amp; Agbadas", desc: "Lavage d&eacute;licat du basin, pr&eacute;servation des broderies et de l'amidon.", color: gold },
              { src: IMG.elegantMan, title: "Costumes &amp; Tailleurs", desc: "Nettoyage &agrave; sec professionnel, repassage impeccable pour vos tenues formelles.", color: accent },
              { src: IMG.waxDrying, title: "Tissus wax &amp; ankara", desc: "Traitement sp&eacute;cifique pour pr&eacute;server l'&eacute;clat des couleurs et la souplesse du tissu.", color: gold },
              { src: IMG.curtain, title: "Rideaux &amp; linge de maison", desc: "D&eacute;crochage, nettoyage, repassage et repose sur demande.", color: accent },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group rounded-2xl overflow-hidden" style={{ backgroundColor: "#FAF8F5", border: "1px solid #E8E2D8" }}>
                <div className="relative overflow-hidden" style={{ height: "220px" }}>
                  <ImageWithFallback src={item.src} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  
                </div>
                <div className="p-5">
                  <h3 style={{ fontSize: "15px", color: "#1A1A1A", marginBottom: "6px" }} dangerouslySetInnerHTML={{ __html: item.title }} />
                  <p style={{ fontSize: "12px", color: "#6B6355", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: item.desc }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KENTE DIVIDER ── */}
      <div className="w-full" style={{ height: "4px", backgroundImage: kenteStripe, backgroundSize: "12px 4px" }} />

      {/* ── IMAGE BANNER ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "300px" }}>
        <ImageWithFallback src={IMG.folded} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, rgba(212,82,58,0.55) 0%, rgba(26,26,26,0.7) 50%, rgba(232,168,48,0.4) 100%)` }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-20 flex flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Sparkles size={28} color={gold} className="mx-auto mb-4" />
            <h2 className="text-white mb-3" style={{ fontSize: "clamp(20px, 3vw, 30px)" }}>
              <span dangerouslySetInnerHTML={{ __html: "La propret&eacute; a un nom : " }} />
              <span style={{ color: gold }}>DaraDaraFo</span>
            </h2>
            <p className="text-white/80 max-w-xl mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Du lavage simple au nettoyage &agrave; sec sp&eacute;cialis&eacute;, en passant par l'entretien de vos pi&egrave;ces les plus pr&eacute;cieuses. Tout est pens&eacute; pour que vos v&ecirc;tements restent impeccables." }} />
          </motion.div>
        </div>
      </section>

      {/* ── BANDE DÉFILANTE D'IMAGES ── */}
      <section className="overflow-hidden" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="flex gap-0">
          {[IMG.clothesline, IMG.steamIron, IMG.waxStack, IMG.basketHead, IMG.hangingColors, IMG.indigoDye, IMG.garmentRack, IMG.marketTextile].map((src, i) => (
            <div key={i} className="flex-shrink-0 relative overflow-hidden" style={{ width: "200px", height: "120px" }}>
              <ImageWithFallback src={src} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "#1A1A1A" }}>
            <span dangerouslySetInnerHTML={{ __html: "Questions " }} />
            <span style={{ color: accent }} dangerouslySetInnerHTML={{ __html: "fr&eacute;quentes" }} />
          </h2>
        </motion.div>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqItems.map((faq, i) => (
            <FaqItem key={i} question={faq.q} answer={faq.a} index={i} />
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 pb-16 lg:pb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-3xl p-8 lg:p-12 text-center" style={{ backgroundColor: "#1A1A1A" }}>
          <Shirt size={28} color={gold} className="mx-auto mb-4" />
          <h2 className="text-white mb-3" style={{ fontSize: "clamp(20px, 3vw, 28px)" }} dangerouslySetInnerHTML={{ __html: "Pr&ecirc;t(e) &agrave; confier votre linge &agrave; DaraDaraFo ?" }} />
          <p className="mb-8 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: "Service professionnel, tarifs transparents en FCFA, livraison &agrave; domicile. Votre linge m&eacute;rite le meilleur." }} />
          <div className="flex flex-wrap gap-3 justify-center">
            <button className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ backgroundColor: accent, fontSize: "13px", fontWeight: 600 }}>
              <ShoppingCart size={16} />
              Commander maintenant
            </button>
            <Link to="/" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white" style={{ fontSize: "13px", border: "1px solid rgba(255,255,255,0.25)" }}>
              <span>Retour accueil</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
