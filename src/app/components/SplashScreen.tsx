import React from "react";

const loadingTexts = [
  "Mode",
  "Beaute",
  "Culture",
  "Elegance",
  "Heritage",
];

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = React.useState(0);
  const [textIndex, setTextIndex] = React.useState(0);
  const [exiting, setExiting] = React.useState(false);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1.2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => setExiting(true), 400);
      setTimeout(() => onFinish(), 1200);
    }
  }, [progress, onFinish]);

  return (
    <>
      {!exiting && (
        <div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: "#1A1A1A" }}
        >
          {/* Background decorative pattern */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Subtle geometric pattern */}
            <svg className="absolute top-0 left-0 w-full h-full opacity-[0.03]" viewBox="0 0 800 800">
              <defs>
                <pattern id="splash-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="#E8A830" strokeWidth="0.5" />
                  <circle cx="30" cy="30" r="3" fill="none" stroke="#E8A830" strokeWidth="0.3" />
                </pattern>
              </defs>
              <rect width="800" height="800" fill="url(#splash-pattern)" />
            </svg>

            {/* Static golden circles */}
            <div
              className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-[0.03]"
              style={{ background: "radial-gradient(circle, #E8A830 0%, transparent 70%)" }}
            />
            <div
              className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full opacity-[0.04]"
              style={{ background: "radial-gradient(circle, #D4523A 0%, transparent 70%)" }}
            />
          </div>

          {/* Main content */}
          <div className="relative z-10 text-center">
            {/* Logo mark - decorative top line */}
            <div
              className="h-[1px] bg-[#E8A830] mx-auto mb-8"
              style={{ width: "60px" }}
            />

            {/* Logo */}
            <div>
              <h1
                className="text-white uppercase m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(42px, 8vw, 72px)",
                  letterSpacing: "0.2em",
                  lineHeight: 1,
                  fontWeight: 700,
                }}
              >
                IPPOO
              </h1>
            </div>

            <div>
              <span
                className="text-[#D4523A] uppercase block mt-1"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(10px, 2vw, 14px)",
                  letterSpacing: "0.5em",
                  fontWeight: 700,
                }}
              >
                Fashion
              </span>
            </div>

            {/* Tagline */}
            <p
              className="text-white/25 mt-6"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
              }}
            >
              Le guide de la mode africaine
            </p>

            {/* Category text */}
            <div className="mt-8 h-6">
              <span
                className="block text-[#E8A830]/60"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "15px",
                  fontStyle: "italic",
                  letterSpacing: "0.1em",
                  fontWeight: 700,
                }}
              >
                {loadingTexts[textIndex]}
              </span>
            </div>

            {/* Progress bar */}
            <div className="mt-10 w-48 mx-auto">
              <div className="h-[1px] bg-white/10 relative overflow-hidden">
                <div
                  className="h-full absolute top-0 left-0"
                  style={{
                    width: `${Math.min(progress, 100)}%`,
                    background: "linear-gradient(90deg, #D4523A, #E8A830)",
                  }}
                />
              </div>
              <div className="flex items-center justify-between mt-3">
                <span
                  className="text-white/20"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "9px", letterSpacing: "0.15em" }}
                >
                  CHARGEMENT
                </span>
                <span
                  className="text-[#E8A830]/50"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "9px" }}
                >
                  {Math.min(Math.round(progress), 100)}%
                </span>
              </div>
            </div>

            {/* Bottom decorative line */}
            <div
              className="h-[1px] bg-[#E8A830] mx-auto mt-10"
              style={{ width: "60px" }}
            />
          </div>

          {/* Bottom text */}
          <div className="absolute bottom-8 text-center">
            <span
              className="text-white/15"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Mode &bull; Beaute &bull; Culture &bull; Lifestyle
            </span>
          </div>
        </div>
      )}
    </>
  );
}