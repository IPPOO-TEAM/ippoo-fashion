import React from "react";
import { Link } from "react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, AnimatePresence } from "../utils/motion-shim";

interface HeroSlide {
  image: string;
  tag: string;
  title: string;
  excerpt: string;
  cta: string;
  to: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  decorativeImage?: string;
  /** Délai entre chaque slide en ms (défaut 6000). 0 désactive l'autoplay. */
  autoPlayInterval?: number;
}

/**
 * Hero Carousel optimisé - rendu memoized pour éviter les Long Tasks
 */
export const HeroCarousel = React.memo(({ slides, decorativeImage, autoPlayInterval = 6000 }: HeroCarouselProps) => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  const nextSlide = React.useCallback(() => {
    setCurrentSlide((s) => (s + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = React.useCallback(() => {
    setCurrentSlide((s) => (s - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = React.useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  // Défilement automatique, en pause au survol / focus.
  React.useEffect(() => {
    if (autoPlayInterval <= 0 || isPaused || slides.length <= 1) return;
    const id = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(id);
  }, [autoPlayInterval, isPaused, slides.length, nextSlide]);

  return (
    <section
      className="relative overflow-hidden bg-[#1A1A1A]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Editorial portrait decorative */}
      {decorativeImage && (
        <div className="hidden 2xl:block absolute right-8 bottom-0 pointer-events-none z-[5]" style={{ opacity: 0.15 }}>
          <img src={decorativeImage} alt="" className="w-[320px] h-auto" loading="lazy" />
        </div>
      )}

      <div className="relative" style={{ height: "calc(100svh - 150px)" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 sm:relative sm:h-[70vh] lg:h-[80vh]"
          >
            <ImageWithFallback
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5 sm:bg-gradient-to-r sm:from-black/80 sm:via-black/45 sm:to-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <div className="absolute inset-0 flex items-end">
              <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 pb-24 sm:pb-14 lg:pb-16 w-full">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="max-w-2xl"
                >
                  <span
                    className="inline-block bg-[#D4523A] text-white px-3 py-1.5 uppercase tracking-[0.15em] mb-3 sm:mb-4"
                    style={{ fontSize: "10px", fontWeight: 700 }}
                  >
                    {slides[currentSlide].tag}
                  </span>
                  <h1
                    className="text-white m-0 mb-3 sm:mb-4"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(28px, 7vw, 50px)",
                      letterSpacing: "0.02em",
                      lineHeight: 1.08,
                    }}
                  >
                    {slides[currentSlide].title}
                  </h1>
                  <p
                    className="text-white/65 max-w-lg mb-5 sm:mb-6 line-clamp-3 sm:line-clamp-none"
                    style={{ fontSize: "14px", lineHeight: 1.7 }}
                  >
                    {slides[currentSlide].excerpt}
                  </p>
                  <Link
                    to={slides[currentSlide].to}
                    className="inline-flex items-center gap-2 bg-white text-[#1A1A1A] px-6 py-3.5 sm:py-3 uppercase tracking-[0.1em] w-full sm:w-auto justify-center sm:justify-start hover:bg-white/90 transition-colors"
                    style={{ fontSize: "12px", fontWeight: 700 }}
                  >
                    {slides[currentSlide].cta}
                    <ArrowRight size={14} />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:bottom-8 sm:right-8 flex items-center gap-3 z-10">
        <button
          onClick={prevSlide}
          className="w-8 h-8 flex items-center justify-center bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
          aria-label="Slide précédent"
        >
          <ChevronLeft size={16} className="text-white" />
        </button>
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              aria-label={`Aller au slide ${i + 1}`}
              className={
                i === currentSlide
                  ? "relative w-6 h-1.5 bg-white/30 overflow-hidden transition-all"
                  : "w-1.5 h-1.5 bg-white/40 hover:bg-white/60 transition-all"
              }
            >
              {i === currentSlide && (
                <motion.span
                  className="absolute inset-y-0 left-0 bg-[#D4B68A]"
                  initial={{ width: "0%" }}
                  animate={{ width: isPaused || autoPlayInterval <= 0 ? "100%" : ["0%", "100%"] }}
                  transition={
                    isPaused || autoPlayInterval <= 0
                      ? { duration: 0.3 }
                      : { duration: autoPlayInterval / 1000, ease: "linear" }
                  }
                />
              )}
            </button>
          ))}
        </div>
        <button
          onClick={nextSlide}
          className="w-8 h-8 flex items-center justify-center bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
          aria-label="Slide suivant"
        >
          <ChevronRight size={16} className="text-white" />
        </button>
      </div>
    </section>
  );
});

HeroCarousel.displayName = "HeroCarousel";
