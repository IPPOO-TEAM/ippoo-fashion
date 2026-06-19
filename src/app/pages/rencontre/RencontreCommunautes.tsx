import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, Users, Heart, Palette, Music, BookOpen, UtensilsCrossed, Dumbbell, Globe, Sparkles, MessageCircle, Lock } from "lucide-react";
import { accent, gold, kenteStripe, mockProfiles } from "./rencontreData";
import { EditableSection } from "../../components/cms/EditableSection";

const groupImg = "https://images.unsplash.com/photo-1766407354000-54a7129f7140?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGVvcGxlJTIwZ3JvdXAlMjBjZWxlYnJhdGlvbiUyMHNvY2lhbCUyMGV2ZW50fGVufDF8fHx8MTc3NDMxNzczM3ww&ixlib=rb-4.1.0&q=80&w=1080";

const communities = [
  { id: 1, name: "Passionn&eacute;s de Mode Africaine", icon: Palette, color: accent, members: 1234, posts: 89, desc: "Partagez vos looks, d&eacute;couvrez des cr&eacute;ateurs et connectez autour du wax, du kente et de la mode contemporaine.", featured: true },
  { id: 2, name: "Amoureux de la Cuisine", icon: UtensilsCrossed, color: gold, members: 876, posts: 45, desc: "Recettes traditionnelles, restaurants &agrave; d&eacute;couvrir et astuces culinaires de toute l'Afrique.", featured: true },
  { id: 3, name: "Voyageurs d'Afrique", icon: Globe, color: "#22C55E", members: 654, posts: 67, desc: "D&eacute;couvrez les plus belles destinations africaines, partagez vos r&eacute;cits et planifiez vos voyages.", featured: false },
  { id: 4, name: "Melomanes & Artistes", icon: Music, color: "#7C3AED", members: 543, posts: 34, desc: "Afrobeats, highlife, mbalax, coup&eacute;-d&eacute;cal&eacute;... Partagez vos coups de c&oelig;ur musicaux.", featured: false },
  { id: 5, name: "Club Lecture", icon: BookOpen, color: "#3B82F6", members: 321, posts: 23, desc: "Litt&eacute;rature africaine, romans, essais et po&eacute;sie. Partageons nos lectures.", featured: false },
  { id: 6, name: "Sport & Bien-&ecirc;tre", icon: Dumbbell, color: "#EC4899", members: 432, posts: 28, desc: "Fitness, yoga, running, danse... &Eacute;changez autour du sport et du bien-&ecirc;tre.", featured: false },
  { id: 7, name: "D&eacute;veloppement personnel", icon: Sparkles, color: gold, members: 567, posts: 41, desc: "Croissance personnelle, m&eacute;ditation, coaching et motivation pour atteindre vos objectifs.", featured: false },
  { id: 8, name: "Entrepreneurs d'Afrique", icon: Heart, color: accent, members: 389, posts: 19, desc: "R&eacute;seautage, conseils business et partage d'exp&eacute;riences entre entrepreneurs africains.", featured: false },
];

export function RencontreCommunautes() {
  const navigate = useNavigate();
  const [joinedIds, setJoinedIds] = React.useState<number[]>([1, 2]);
  const [activeTab, setActiveTab] = React.useState<"all" | "joined">("all");

  const toggleJoin = (id: number) => {
    setJoinedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const displayed = activeTab === "joined" ? communities.filter(c => joinedIds.includes(c.id)) : communities;

  return (
    <div className="max-w-[600px] mx-auto pb-8">
      <EditableSection pageId="rencontre-communautes" slotId="hero" />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} color="#1A1A1A" /></button>
        <div>
          <h2 style={{ fontSize: "18px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Communaut&eacute;s" }} />
          <p style={{ fontSize: "10px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Retrouvez-vous autour de passions communes" }} />
        </div>
      </div>

      <div className="w-full" style={{ height: "3px", backgroundImage: kenteStripe, backgroundSize: "12px 3px" }} />

      {/* Banner */}
      <div className="relative" style={{ height: "160px" }}>
        <ImageWithFallback src={groupImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <h3 className="text-white mb-1" style={{ fontSize: "16px", fontFamily: "'Playfair Display', serif" }} dangerouslySetInnerHTML={{ __html: "Connectez par centres d'int&eacute;r&ecirc;t" }} />
          <p className="text-white/60" style={{ fontSize: "11px" }} dangerouslySetInnerHTML={{ __html: `${communities.length} communaut&eacute;s actives &bull; ${communities.reduce((a, c) => a + c.members, 0).toLocaleString()} membres` }} />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 py-3 flex gap-2">
        {([["all", "Toutes"], ["joined", "Mes communaut&eacute;s"]] as const).map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)} className="rounded-full px-4 py-1.5" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: activeTab === key ? accent : "#FFF", color: activeTab === key ? "#FFF" : "#6B6355", border: `1px solid ${activeTab === key ? accent : "#E8E2D8"}` }} dangerouslySetInnerHTML={{ __html: label }} />
        ))}
      </div>

      {/* Communities list */}
      <div className="px-4 space-y-3">
        {displayed.map((comm, i) => {
          const joined = joinedIds.includes(comm.id);
          return (
            <motion.div key={comm.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="rounded-2xl p-4" style={{ backgroundColor: "#FFF", border: `1px solid ${joined ? `${comm.color}25` : "#E8E2D8"}` }}>
              <div className="flex items-start gap-3">
                <div className="rounded-xl w-11 h-11 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${comm.color}10` }}>
                  <comm.icon size={20} color={comm.color} />
                </div>
                <div className="flex-1">
                  <h4 style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: comm.name }} />
                  <p style={{ fontSize: "10px", color: "#9B9285", lineHeight: 1.5, marginTop: "2px" }} dangerouslySetInnerHTML={{ __html: comm.desc }} />
                  <div className="flex items-center gap-4 mt-2.5">
                    <div className="flex items-center gap-1">
                      <Users size={10} color="#C4BEB4" />
                      <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{comm.members.toLocaleString()} membres</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle size={10} color="#C4BEB4" />
                      <span style={{ fontSize: "9px", color: "#C4BEB4" }}>{comm.posts} posts</span>
                    </div>
                  </div>
                  {/* Member avatars */}
                  <div className="flex items-center mt-2.5">
                    <div className="flex -space-x-2">
                      {mockProfiles.slice(0, 4).map(p => (
                        <div key={p.id} className="rounded-full overflow-hidden" style={{ width: "22px", height: "22px", border: "1.5px solid #FFF" }}>
                          <ImageWithFallback src={p.image} alt="" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                    <span className="ml-2" style={{ fontSize: "9px", color: "#9B9285" }}>et {comm.members - 4} autres</span>
                  </div>
                </div>
              </div>
              <button onClick={() => toggleJoin(comm.id)} className="w-full rounded-full py-2 mt-3 transition-all" style={{ fontSize: "11px", fontWeight: 600, backgroundColor: joined ? "#FAF8F5" : comm.color, color: joined ? "#6B6355" : "#FFF", border: joined ? "1px solid #E8E2D8" : "none" }}>
                {joined ? "Membre" : "Rejoindre"}
              </button>
            </motion.div>
          );
        })}
      </div>

      {displayed.length === 0 && (
        <div className="text-center py-12 px-4">
          <Users size={40} color="#E8E2D8" className="mx-auto mb-3" />
          <p style={{ fontSize: "13px", color: "#9B9285" }} dangerouslySetInnerHTML={{ __html: "Vous n'avez pas encore rejoint de communaut&eacute;." }} />
          <button onClick={() => setActiveTab("all")} className="rounded-full px-5 py-2 mt-3" style={{ fontSize: "11px", color: accent, fontWeight: 600, border: `1px solid ${accent}` }} dangerouslySetInnerHTML={{ __html: "D&eacute;couvrir les communaut&eacute;s" }} />
        </div>
      )}
    </div>
  );
}