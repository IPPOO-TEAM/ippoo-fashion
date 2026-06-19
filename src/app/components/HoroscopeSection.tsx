import React from "react";
import { Link } from "react-router";
import { Sparkles, ChevronLeft, ChevronRight, Heart, Palette, Star, ArrowRight } from "lucide-react";
import { allSigns } from "../data/horoscopeData";
import { ZodiacIcon } from "./ZodiacIcon";

export function HoroscopeSection() {
  const [selected, setSelected] = React.useState(0);
  const sign = allSigns[selected];

  const goNext = () => setSelected((p) => (p + 1) % 12);
  const goPrev = () => setSelected((p) => (p - 1 + 12) % 12);

  return (
    <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F0A1E 0%, #1A1035 40%, #0D1B2A 100%)" }}>
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.4 + 0.1,
            }}
          />
        ))}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full" style={{ background: "radial-gradient(circle, rgba(212,182,138,0.08) 0%, transparent 70%)" }} />
      </div>

      
    </section>
  );
}