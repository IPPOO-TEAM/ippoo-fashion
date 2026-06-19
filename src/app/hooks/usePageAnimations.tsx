import React from "react";
import { motion } from "../utils/motion-shim";

// Hook pour les animations de page
export function usePageAnimations() {
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    setIsLoaded(true);
  }, []);

  return {
    isLoaded,
    pageVariants: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
    },
    pageTransition: {
      type: "spring" as const,
      damping: 20,
      stiffness: 100,
    },
  };
}

// Wrapper de page animée
export function AnimatedPage({ children }: { children: React.ReactNode }) {
  const { pageVariants, pageTransition } = usePageAnimations();

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}

// Hook pour les animations de scroll
export function useScrollAnimation() {
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { scrollY };
}

// Composant pour animation au scroll
export function ScrollReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay, duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}

// Bouton animé réutilisable
export function AnimatedButton({
  children,
  onClick,
  className = "",
  variant = "primary",
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
}) {
  const getVariantClass = () => {
    switch (variant) {
      case "primary":
        return "bg-gradient-to-r from-[#D4523A] to-[#E8A830] text-white shadow-lg";
      case "secondary":
        return "bg-white text-gray-900 border-2 border-gray-300 shadow-sm";
      case "ghost":
        return "bg-transparent text-gray-700 hover:bg-gray-100";
      default:
        return "";
    }
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`px-6 py-3 rounded-xl font-semibold transition-all ${getVariantClass()} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {children}
    </motion.button>
  );
}

// Carte animée réutilisable
export function AnimatedCard({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className={`bg-white rounded-2xl shadow-lg ${className}`}
    >
      {children}
    </motion.div>
  );
}

// Badge pulsant
export function PulsingBadge({
  children,
  color = "red",
}: {
  children: React.ReactNode;
  color?: "red" | "green" | "blue" | "yellow" | "purple";
}) {
  const getColorClass = () => {
    switch (color) {
      case "red":
        return "bg-red-500";
      case "green":
        return "bg-green-500";
      case "blue":
        return "bg-blue-500";
      case "yellow":
        return "bg-yellow-500";
      case "purple":
        return "bg-purple-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="relative inline-flex">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [1, 0.5, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "loop",
        }}
        className={`absolute inset-0 ${getColorClass()} rounded-full blur-md`}
      />
      <div className={`relative ${getColorClass()} rounded-full px-3 py-1 text-white text-xs font-semibold`}>
        {children}
      </div>
    </div>
  );
}

// Animation de compteur
export function AnimatedCounter({
  value,
  duration = 1,
  suffix = "",
}: {
  value: number;
  duration?: number;
  suffix?: string;
}) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const end = value;
    const increment = end / (duration * 60); // 60 fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <motion.span
      key={count}
      initial={{ scale: 1.2, color: "#D4523A" }}
      animate={{ scale: 1, color: "inherit" }}
      transition={{ duration: 0.3 }}
    >
      {count.toLocaleString("fr-FR")}
      {suffix}
    </motion.span>
  );
}

// Shimmer loading skeleton
export function ShimmerSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-gray-200 rounded ${className}`}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
        animate={{
          x: ["-100%", "200%"],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}

// Floating animation (pour icônes, badges, etc.)
export function FloatingElement({
  children,
  duration = 3,
  yOffset = 20,
}: {
  children: React.ReactNode;
  duration?: number;
  yOffset?: number;
}) {
  return (
    <motion.div
      animate={{
        y: [-yOffset, yOffset, -yOffset],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

// Rotating element
export function RotatingElement({
  children,
  duration = 20,
}: {
  children: React.ReactNode;
  duration?: number;
}) {
  return (
    <motion.div
      animate={{
        rotate: 360,
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {children}
    </motion.div>
  );
}

// Shake animation (pour attirer l'attention)
export function ShakeElement({
  children,
  trigger,
}: {
  children: React.ReactNode;
  trigger: boolean;
}) {
  return (
    <motion.div
      animate={
        trigger
          ? {
              x: [0, -10, 10, -10, 10, 0],
              transition: { duration: 0.5 },
            }
          : {}
      }
    >
      {children}
    </motion.div>
  );
}

// Bounce animation
export function BounceElement({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 10,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

// Stagger children animation
export function StaggerContainer({
  children,
  staggerDelay = 0.1,
}: {
  children: React.ReactNode;
  staggerDelay?: number;
}) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      {children}
    </motion.div>
  );
}

// Item pour StaggerContainer
export function StaggerItem({ children }: { children: React.ReactNode }) {
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return <motion.div variants={item}>{children}</motion.div>;
}
