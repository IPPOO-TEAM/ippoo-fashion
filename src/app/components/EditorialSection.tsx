import React from "react";
import { BookOpen, Quote, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "../utils/motion-shim";

interface ContentBlock {
  type: "text-image" | "image-text" | "quote" | "full-image" | "cards";
  text?: string;
  image?: string;
  imageAlt?: string;
  quote?: string;
  quoteAuthor?: string;
  cards?: { icon?: React.ElementType; title: string; desc: string; image?: string }[];
}

interface EditorialSectionProps {
  accentColor?: string;
  tag: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  heroImage?: string;
  heroImageAlt?: string;
  blocks?: ContentBlock[];
  topics?: string[];
  bgColor?: string;
}

export function EditorialSection({
  accentColor = "#E8A830",
  tag,
  title,
  titleAccent,
  subtitle,
  heroImage,
  heroImageAlt = "",
  blocks = [],
  topics,
  bgColor = "#FAF8F5",
}: EditorialSectionProps) {
  return (
    <section style={{ backgroundColor: bgColor }}>
      {/* Hero banner with image */}
      {heroImage && (
        <div className="relative overflow-hidden" style={{ minHeight: "340px" }}>
          <ImageWithFallback src={heroImage} alt={heroImageAlt} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
          <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-16 lg:py-24 flex flex-col justify-end h-full" style={{ minHeight: "340px" }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              
              <h2 className="text-white m-0 mb-2 max-w-2xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 40px)", lineHeight: 1.12 }}>
                <span dangerouslySetInnerHTML={{ __html: title }} />
                {titleAccent && (
                  <> <span style={{ color: accentColor }} dangerouslySetInnerHTML={{ __html: titleAccent }} /></>
                )}
              </h2>
              {subtitle && (
                <p className="text-white/60 m-0 max-w-xl" style={{ fontSize: "14px", lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: subtitle }} />
              )}
            </motion.div>
          </div>
        </div>
      )}

      {/* Header without hero */}
      {!heroImage && (
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 pt-16 lg:pt-24 pb-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <BookOpen size={14} style={{ color: accentColor }} />
              <span className="uppercase tracking-[0.2em]" style={{ fontSize: "10px", fontWeight: 700, color: accentColor }} dangerouslySetInnerHTML={{ __html: tag }} />
            </div>
            <h2 className="text-[#1A1A1A] m-0 mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 36px)", lineHeight: 1.12 }}>
              <span dangerouslySetInnerHTML={{ __html: title }} />
              {titleAccent && (
                <> <span style={{ color: accentColor }} dangerouslySetInnerHTML={{ __html: titleAccent }} /></>
              )}
            </h2>
            {subtitle && (
              <p className="text-[#6B6355] m-0 max-w-xl mx-auto" style={{ fontSize: "14px", lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: subtitle }} />
            )}
          </div>
        </div>
      )}

      {/* Topics pills */}
      {topics && topics.length > 0 && (
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            {topics.map((topic, i) => (
              <span
                key={i}
                className="px-3 py-1.5 border bg-white text-[#6B6355]"
                style={{ fontSize: "10px", fontWeight: 600, borderColor: "rgba(0,0,0,0.08)" }}
                dangerouslySetInnerHTML={{ __html: topic }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Content blocks */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 pb-16 lg:pb-24">
        {blocks.map((block, i) => {
          if (block.type === "text-image" || block.type === "image-text") {
            const isImageLeft = block.type === "image-text";
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center py-8 lg:py-14 ${i > 0 ? "border-t border-black/5" : ""}`}
              >
                {/* Image */}
                <div className={`relative overflow-hidden ${isImageLeft ? "lg:order-1" : "lg:order-2"}`} style={{ aspectRatio: "4/3" }}>
                  {block.image && (
                    <ImageWithFallback src={block.image} alt={block.imageAlt || ""} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                  {/* Accent corner */}
                  <div className="absolute top-0 left-0 w-16 h-1" style={{ backgroundColor: accentColor }} />
                  <div className="absolute top-0 left-0 w-1 h-16" style={{ backgroundColor: accentColor }} />
                </div>

                {/* Text */}
                <div className={`${isImageLeft ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="w-10 h-0.5 mb-5" style={{ backgroundColor: accentColor }} />
                  <p
                    className="text-[#3A3A3A] m-0"
                    style={{ fontSize: "15px", lineHeight: 2 }}
                    dangerouslySetInnerHTML={{ __html: block.text || "" }}
                  />
                </div>
              </motion.div>
            );
          }

          if (block.type === "quote") {
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="py-10 lg:py-16 my-4"
              >
                <div className="max-w-2xl mx-auto text-center relative">
                  <Quote size={36} className="mx-auto mb-4 opacity-15" style={{ color: accentColor }} />
                  <blockquote
                    className="text-[#1A1A1A] m-0 mb-4"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: 1.6, fontStyle: "italic" }}
                    dangerouslySetInnerHTML={{ __html: block.quote || "" }}
                  />
                  {block.quoteAuthor && (
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
                      
                      <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          }

          if (block.type === "full-image") {
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="py-6 lg:py-10"
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
                  {block.image && (
                    <ImageWithFallback src={block.image} alt={block.imageAlt || ""} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {block.text && (
                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
                      <p className="text-white/90 m-0 max-w-xl" style={{ fontSize: "14px", lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: block.text }} />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          }

          if (block.type === "cards" && block.cards) {
            return (
              <div
                key={i}
                className="py-8 lg:py-12"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {block.cards.map((card, ci) => {
                    const Icon = card.icon;
                    return (
                      <motion.div
                        key={ci}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.4, delay: ci * 0.1 }}
                        className="bg-white border border-black/6 overflow-hidden hover:shadow-lg transition-all duration-300"
                      >
                        {card.image && (
                          <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                            <ImageWithFallback src={card.image} alt={card.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                          </div>
                        )}
                        <div className="p-5">
                          {Icon && !card.image && (
                            <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: accentColor + "15" }}>
                              <Icon size={18} style={{ color: accentColor }} />
                            </div>
                          )}
                          <h4 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }} dangerouslySetInnerHTML={{ __html: card.title }} />
                          <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: card.desc }} />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          }

          return null;
        })}
      </div>
    </section>
  );
}