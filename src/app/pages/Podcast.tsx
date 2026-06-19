import React from "react";
import { Link } from "react-router";
import { motion } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Play, Pause, Headphones, Clock, Mic } from "lucide-react";
import { ProductsSection } from "../components/ProductsSection";
import { BannerCTA, StripCTA } from "../components/CTASection";
import { EditableSection } from "../components/cms/EditableSection";

const studioImg = "https://images.unsplash.com/photo-1698884292186-b1a40f72a1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwc3R1ZGlvJTIwaGVhZHBob25lcyUyMG1pY3JvcGhvbmUlMjByZWNvcmRpbmclMjBkYXJrfGVufDF8fHx8MTc3Mzc5ODIyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const interviewImg = "https://images.unsplash.com/photo-1655947717064-d856af599bd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvZGNhc3QlMjBpbnRlcnZpZXclMjBzcGVha2luZyUyMHN0dWRpbyUyMHdhcm18ZW58MXx8fHwxNzczNzk4MjMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const heroImg = "https://images.unsplash.com/photo-1648522168698-537da0654bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwbWljcm9waG9uZSUyMHN0dWRpbyUyMGRhcmslMjBtaW5pbWFsfGVufDF8fHx8MTc3MzU5OTUyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const episodes = [
  { id: 1, number: "EP. 12", title: "L'Elegance comme Philosophie de Vie", guest: "Amina Diallo, styliste", duration: "45 min", desc: "Comment le vetement devient un outil de confiance et d'expression personnelle.", isNew: true },
  { id: 2, number: "EP. 11", title: "Colorimetrie : Trouver ses Couleurs", guest: "Fatou Ndiaye, consultante image", duration: "38 min", desc: "Les cles pour identifier les nuances qui illuminent votre visage et votre allure.", isNew: false },
  { id: 3, number: "EP. 10", title: "Beaute Naturelle : Retour aux Sources", guest: "Chioma Okafor, cosmetologue", duration: "42 min", desc: "Rituels ancestraux et ingredients naturels africains au service de la beaute moderne.", isNew: false },
  { id: 4, number: "EP. 09", title: "Mode Africaine : Renaissance Globale", guest: "Kwame Asante, designer", duration: "50 min", desc: "Comment les createurs africains redefinissent la mode internationale.", isNew: false },
  { id: 5, number: "EP. 08", title: "Maternite & Style : Rester Soi", guest: "Nana Ama, blogueuse", duration: "35 min", desc: "Conseils pratiques pour maintenir son style personnel pendant et apres la grossesse.", isNew: false },
  { id: 6, number: "EP. 07", title: "Luxe Discret : L'Art de la Subtilite", guest: "Sophie Mensah, editrice mode", duration: "40 min", desc: "Porter des pieces d'exception avec naturel et sans ostentation.", isNew: false },
];

export function Podcast() {
  const [playing, setPlaying] = React.useState<number | null>(null);

  return (
    <div>
      <EditableSection pageId="podcast" slotId="hero" />
      <div className="border-b border-black/5">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">Podcast</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 border-b border-black/8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-[#B86B5A] flex items-center justify-center">
            <Mic size={14} className="text-white" />
          </div>
          <span className="text-[#B86B5A] uppercase tracking-[0.15em]" style={{ fontSize: "11px" }}>IPPOO Talks</span>
        </div>
        <h1 className="uppercase m-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "0.05em", lineHeight: 1.1 }}>
          Podcast
        </h1>
        <p className="text-[#6B6355] mt-2 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.6 }}>
          Conversations intimes et inspirantes sur l'image de soi, la confiance et l'evolution du style.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            {/* Featured episode */}
            <div className="bg-[#1A1A1A] p-5 lg:p-7 mb-8 flex flex-col sm:flex-row gap-5">
              <div className="w-full sm:w-[200px] shrink-0 relative overflow-hidden">
                <ImageWithFallback src={heroImg} alt="Podcast" className="w-full aspect-square sm:aspect-auto sm:h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => setPlaying(playing === 1 ? null : 1)}
                    className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    {playing === 1 ? <Pause size={22} className="text-white" /> : <Play size={22} className="text-white ml-1" />}
                  </button>
                </div>
              </div>
              <div className="text-white flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-[#B86B5A] text-white px-2 py-0.5 uppercase tracking-wider" style={{ fontSize: "9px" }}>Nouveau</span>
                  <span className="text-[#D4B68A]" style={{ fontSize: "11px" }}>EP. 12</span>
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", lineHeight: 1.3 }} className="mb-2">
                  L'Elegance comme Philosophie de Vie
                </h2>
                <p className="text-[#D4B68A] mb-3" style={{ fontSize: "13px" }}>Avec Amina Diallo, styliste</p>
                <p className="text-white/50" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                  Comment le vetement devient un outil de confiance et d'expression personnelle.
                </p>
                <div className="flex items-center gap-2 mt-3 text-white/40" style={{ fontSize: "11px" }}>
                  <Clock size={12} /> <span>45 min</span>
                </div>
                {playing === 1 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-[#B86B5A] rounded-full" initial={{ width: "0%" }} animate={{ width: "35%" }} transition={{ duration: 2, ease: "easeOut" }} />
                      </div>
                      <span className="text-white/40 shrink-0" style={{ fontSize: "11px" }}>15:42 / 45:00</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Episodes list */}
            <h3 className="uppercase tracking-[0.12em] mb-5 pb-3 border-b-2 border-[#1A1A1A]" style={{ fontSize: "12px" }}>Tous les Episodes</h3>
            <div className="space-y-0">
              {episodes.slice(1).map((ep, i) => (
                <motion.div key={ep.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="border-b border-black/5 py-5 first:pt-0 group cursor-pointer">
                  <div className="flex gap-4">
                    <button
                      onClick={() => setPlaying(playing === ep.id ? null : ep.id)}
                      className="w-12 h-12 rounded-full bg-[#F5F0EB] flex items-center justify-center shrink-0 group-hover:bg-[#B86B5A] group-hover:text-white transition-colors"
                    >
                      {playing === ep.id ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#B86B5A] uppercase tracking-wider" style={{ fontSize: "10px" }}>{ep.number}</span>
                        <span className="text-[#6B6355]/40 flex items-center gap-1" style={{ fontSize: "10px" }}>
                          <Clock size={10} /> {ep.duration}
                        </span>
                      </div>
                      <h4 className="group-hover:text-[#B86B5A] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", lineHeight: 1.35 }}>
                        {ep.title}
                      </h4>
                      <p className="text-[#D4B68A] mt-0.5" style={{ fontSize: "12px" }}>{ep.guest}</p>
                      <p className="text-[#6B6355] mt-1 line-clamp-1" style={{ fontSize: "13px", lineHeight: 1.5 }}>{ep.desc}</p>

                      {playing === ep.id && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3">
                          <div className="bg-[#F5F0EB] rounded-sm p-3">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 h-1 bg-[#E8DCCB] rounded-full overflow-hidden">
                                <motion.div className="h-full bg-[#B86B5A] rounded-full" initial={{ width: "0%" }} animate={{ width: "25%" }} transition={{ duration: 2, ease: "easeOut" }} />
                              </div>
                              <span className="text-[#6B6355] shrink-0" style={{ fontSize: "10px" }}>12:30 / {ep.duration}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-[#F5F0EB] p-5 lg:p-6 mb-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E8DCCB] flex items-center justify-center mx-auto mb-4">
                <Headphones size={26} className="text-[#B86B5A]" />
              </div>
              <h4 className="uppercase tracking-[0.12em] mb-3" style={{ fontSize: "12px" }}>Ecouter Sur</h4>
              <div className="space-y-2">
                {["Apple Podcasts", "Spotify", "Google Podcasts"].map(p => (
                  <button key={p}
                    className="w-full border border-[#1A1A1A]/15 bg-white py-2.5 uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-all"
                    style={{ fontSize: "11px" }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1A1A] p-5 lg:p-6 text-white">
              <h4 className="uppercase tracking-[0.12em] text-[#D4B68A] mb-3" style={{ fontSize: "12px" }}>
                Ne rien manquer
              </h4>
              <p className="text-white/50 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                Recevez chaque nouvel episode directement dans votre boite mail.
              </p>
              <input type="email" placeholder="Votre email" className="w-full bg-white/10 border border-white/15 px-4 py-2.5 text-white placeholder-white/30 mb-3 text-[13px]" />
              <button className="w-full bg-[#B86B5A] text-white py-2.5 uppercase tracking-wider hover:bg-[#a35d4d] transition-colors text-[11px]">
                S'abonner
              </button>
            </div>
          </aside>
        </div>
      </div>

      <StripCTA
        text="&Eacute;coutez nos podcasts sur Spotify, Apple Podcasts et YouTube"
        buttonText="S'abonner au podcast"
        buttonLink="/club-ippoo"
        variant="accent"
      />

      <ProductsSection seed="podcast" accentColor="#B86B5A" title="Shopping du moment" subtitle="En ce moment" />

      <BannerCTA
        variant="dark"
        title="Proposez un sujet ou devenez invit&eacute;(e)"
        subtitle="Vous avez une expertise mode, beaut&eacute; ou culture africaine ? Partagez-la dans notre podcast."
        buttonText="Nous contacter"
        buttonLink="/partenaires"
      />
    </div>
  );
}