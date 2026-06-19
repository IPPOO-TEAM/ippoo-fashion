import React from "react";
import { motion } from "../utils/motion-shim";

/**
 * Wrapper de transition pour les pages
 * Améliore la perception de fluidité lors de la navigation
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Loader de page simple et rapide
 */
export function PageLoader() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        background: "linear-gradient(90deg, #D4523A 0%, #E8A830 100%)",
        zIndex: 9999,
        animation: "pageLoadProgress 1.5s ease-in-out infinite",
      }}
    />
  );
}
