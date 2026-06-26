import React from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "../utils/motion-shim";
import {
  AD_CAROUSEL_CHANGED,
  listSlidesForPlacement,
  loadAdState,
  type AdSlide,
} from "../data/adCarousel";

/** S'abonne aux diapos d'un emplacement + aux réglages, avec MAJ en direct. */
function useAdSlides(placement: string) {
  const read = React.useCallback(
    () => ({
      slides: listSlidesForPlacement(placement),
      settings: loadAdState().settings,
    }),
    [placement]
  );
  const [data, setData] = React.useState(read);
  React.useEffect(() => {
    const refresh = () => setData(read());
    refresh();
    window.addEventListener(AD_CAROUSEL_CHANGED, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(AD_CAROUSEL_CHANGED, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [read]);
  return data;
}

const alignClasses: Record<AdSlide["align"], string> = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
};

const isExternal = (link: string) => /^https?:\/\//.test(link);

export function AdCarousel({ placement }: { placement: string }) {
  const { slides, settings } = useAdSlides(placement);
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const count = slides.length;

  const next = React.useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = React.useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  React.useEffect(() => {
    if (index >= count) setIndex(0);
  }, [count, index]);

  React.useEffect(() => {
    if (count <= 1 || paused || settings.autoPlayMs <= 0) return;
    const id = setInterval(next, settings.autoPlayMs);
    return () => clearInterval(id);
  }, [count, paused, settings.autoPlayMs, next]);

  if (count === 0) return null;
  const slide = slides[Math.min(index, count - 1)];
  const objectFit = settings.fit === "contain" ? "object-contain" : "object-cover";

  return (
    <section
      aria-label="Publicités"
      className="relative w-full overflow-hidden bg-[#1A1A1A]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Hauteur responsive : s'adapte au viewport, images plein cadre */}
      <div className="relative w-full h-[clamp(220px,42vw,560px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {settings.fit === "contain" && (
              <img
                src={slide.image}
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-40"
              />
            )}
            <img
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full ${objectFit}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 sm:bg-gradient-to-r sm:from-black/75 sm:via-black/35 sm:to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-center">
              <div className="max-w-[1400px] w-full mx-auto px-5 sm:px-8">
                <div className={`flex flex-col gap-3 max-w-xl ${alignClasses[slide.align]} ${slide.align === "center" ? "mx-auto" : slide.align === "right" ? "ml-auto" : ""}`}>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="text-white m-0"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px,3.4vw,40px)", lineHeight: 1.1 }}
                  >
                    {slide.title}
                  </motion.h2>
                  {slide.description && (
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.25 }}
                      className="text-white/80 m-0 max-w-md"
                      style={{ fontSize: "clamp(12px,1.4vw,15px)", lineHeight: 1.6 }}
                    >
                      {slide.description}
                    </motion.p>
                  )}
                  {slide.ctaLabel && slide.ctaLink && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.35 }}
                    >
                      {isExternal(slide.ctaLink) ? (
                        <a
                          href={slide.ctaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-white text-[#1A1A1A] px-6 py-3 uppercase tracking-[0.1em] hover:bg-white/90 transition-colors"
                          style={{ fontSize: "12px", fontWeight: 700 }}
                        >
                          {slide.ctaLabel} <ArrowRight size={14} />
                        </a>
                      ) : (
                        <Link
                          to={slide.ctaLink}
                          className="inline-flex items-center gap-2 bg-white text-[#1A1A1A] px-6 py-3 uppercase tracking-[0.1em] hover:bg-white/90 transition-colors"
                          style={{ fontSize: "12px", fontWeight: 700 }}
                        >
                          {slide.ctaLabel} <ArrowRight size={14} />
                        </Link>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Contrôles */}
        {count > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Précédent"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-white/15 backdrop-blur-sm hover:bg-white/30 transition-colors z-10"
            >
              <ChevronLeft size={18} className="text-white" />
            </button>
            <button
              onClick={next}
              aria-label="Suivant"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-white/15 backdrop-blur-sm hover:bg-white/30 transition-colors z-10"
            >
              <ChevronRight size={18} className="text-white" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Diapo ${i + 1}`}
                  className={i === index ? "w-6 h-1.5 bg-white transition-all" : "w-1.5 h-1.5 bg-white/50 hover:bg-white/80 transition-all"}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/** Affiche le carrousel publicitaire pour un emplacement donné (ou rien). */
export function AdSlot({ placement, className }: { placement: string; className?: string }) {
  const { slides } = useAdSlides(placement);
  if (slides.length === 0) return null;
  return (
    <div className={className}>
      <AdCarousel placement={placement} />
    </div>
  );
}
