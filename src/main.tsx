// Point d'entrée autonome (build Vite / Cloudflare).
// Dans Figma Make, l'aperçu utilise __figma__entrypoint__.ts à la place.
import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(<App />);
