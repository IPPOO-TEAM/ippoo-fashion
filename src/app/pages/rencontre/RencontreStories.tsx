import React from "react";
import { useNavigate } from "react-router";
import { motion } from "../../utils/motion-shim";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { X, Heart, MessageCircle, Send, ChevronLeft, ChevronRight, Plus, Camera, Eye, Clock } from "lucide-react";
import { accent, gold, mockProfiles } from "./rencontreData";
import { EditableSection } from "../../components/cms/EditableSection";

interface Story {
  id: number;
  profileId: number;
  image: string;
  caption: string;
  time: string;
  views: number;
  likes: number;
}

const mockStories: Story[] = [
  { id: 1, profileId: 1, image: "https://images.unsplash.com/photo-1759250578864-04ef16185188?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBzZWxmaWUlMjBnb2xkZW4lMjBob3VyJTIwdmlicmFudHxlbnwxfHx8fDE3NzQzMTY3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080", caption: "Golden hour &agrave; Bamako &#x2728;", time: "Il y a 2h", views: 87, likes: 34 },
  { id: 2, profileId: 6, image: "https://images.unsplash.com/photo-1771736822504-1c7130066984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHVyYmFuJTIwZmFzaGlvbiUyMHN0cmVldCUyMHN0eWxlJTIwY29vbHxlbnwxfHx8fDE3NzQzMTY3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080", caption: "Nouveau look pour la sc&egrave;ne de ce soir &#x1F3B6;", time: "Il y a 4h", views: 56, likes: 21 },
  { id: 3, profileId: 3, image: "https://images.unsplash.com/photo-1770393391946-7d9b658deec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBhZnJvJTIwbmF0dXJhbCUyMGJlYXV0eSUyMGdsb3dpbmd8ZW58MXx8fHwxNzc0MzE2MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080", caption: "Mon atelier, mon univers &#x1F3A8;", time: "Il y a 5h", views: 104, likes: 45 },
  { id: 4, profileId: 7, image: "https://images.unsplash.com/photo-1770777352873-d7eac408af7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjB0cmFkaXRpb25hbCUyMGpld2VscnklMjByZWdhbCUyMGdvbGRlbnxlbnwxfHx8fDE3NzQzMTYxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080", caption: "Weekend au village, retour aux sources &#x1F33F;", time: "Il y a 8h", views: 72, likes: 28 },
  { id: 5, profileId: 4, image: "https://images.unsplash.com/photo-1772521234624-f8d395ad1297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNhc3VhbCUyMHNtaWxlJTIwaGFuZHNvbWUlMjBvdXRkb29yfGVufDF8fHx8MTc3NDMxNjE4OXww&ixlib=rb-4.1.0&q=80&w=1080", caption: "Apr&egrave;s le sport, on se repose &#x1F4AA;", time: "Il y a 10h", views: 43, likes: 17 },
  { id: 6, profileId: 5, image: "https://images.unsplash.com/photo-1563378815260-6e67a0c7d5db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwYWNjZXNzb3JpZXMlMjBjb2xvcmZ1bCUyMG1hcmtldCUyMEFmcmljYXxlbnwxfHx8fDE3NzQzMTY3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080", caption: "Shopping au march&eacute; HKB &#x1F6CD;&#xFE0F;", time: "Il y a 12h", views: 91, likes: 39 },
  { id: 7, profileId: 2, image: "https://images.unsplash.com/photo-1754485115876-9221149ccc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHN1aXQlMjBjb25maWRlbnQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MzE2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080", caption: "Pr&ecirc;t pour la conf&eacute;rence &#x1F4BC;", time: "Il y a 14h", views: 65, likes: 22 },
  { id: 8, profileId: 9, image: "https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080", caption: "Appel vid&eacute;o avec ma meilleure amie &#x1F4F1;", time: "Il y a 18h", views: 38, likes: 14 },
];

export function RencontreStories() {
  const navigate = useNavigate();
  const [viewingStory, setViewingStory] = React.useState<number | null>(null);
  const [storyLiked, setStoryLiked] = React.useState<number[]>([]);
  const [progress, setProgress] = React.useState(0);
  const [reply, setReply] = React.useState("");

  const currentStory = viewingStory !== null ? mockStories[viewingStory] : null;
  const currentProfile = currentStory ? mockProfiles.find(p => p.id === currentStory.profileId) : null;

  // Group stories by profile
  const storyGroups = React.useMemo(() => {
    const groups: { profileId: number; stories: Story[]; profile: typeof mockProfiles[0] }[] = [];
    mockStories.forEach(s => {
      const existing = groups.find(g => g.profileId === s.profileId);
      if (existing) {
        existing.stories.push(s);
      } else {
        const profile = mockProfiles.find(p => p.id === s.profileId);
        if (profile) groups.push({ profileId: s.profileId, stories: [s], profile });
      }
    });
    return groups;
  }, []);

  // Story timer
  React.useEffect(() => {
    if (viewingStory === null) return;
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          // Auto-advance to next story
          if (viewingStory < mockStories.length - 1) {
            setViewingStory(viewingStory + 1);
          } else {
            setViewingStory(null);
          }
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [viewingStory]);

  const toggleLikeStory = (id: number) => {
    setStoryLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  // ── Full-screen story viewer ──
  if (viewingStory !== null && currentStory && currentProfile) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ backgroundColor: "#000" }}>
        <EditableSection pageId="rencontre-stories" slotId="hero" />
        <div className="relative w-full max-w-[600px] h-full mx-auto">
          {/* Story image */}
          <ImageWithFallback src={currentStory.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />

          {/* Progress bars */}
          <div className="absolute top-3 left-3 right-3 flex gap-1 z-20">
            {mockStories.map((_, i) => (
              <div key={i} className="flex-1 rounded-full overflow-hidden" style={{ height: "2.5px", backgroundColor: "rgba(255,255,255,0.25)" }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: i < viewingStory ? "100%" : i === viewingStory ? `${progress}%` : "0%",
                    backgroundColor: "#FFF",
                    transition: i === viewingStory ? "width 0.1s linear" : "none",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="absolute top-7 left-3 right-3 z-20 flex items-center justify-between">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate(`/rencontre/profil/${currentProfile.id}`)}>
              <div className="rounded-full overflow-hidden" style={{ width: "36px", height: "36px", border: "2px solid #FFF" }}>
                <ImageWithFallback src={currentProfile.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-white block" style={{ fontSize: "13px", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: currentProfile.name }} />
                <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.6)" }}>{currentStory.time}</span>
              </div>
            </div>
            <button onClick={() => setViewingStory(null)} className="rounded-full w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
              <X size={18} color="#FFF" />
            </button>
          </div>

          {/* Tap zones for nav */}
          <div className="absolute inset-0 z-10 flex">
            <button className="w-1/3 h-full" onClick={() => viewingStory > 0 && setViewingStory(viewingStory - 1)} />
            <div className="w-1/3 h-full" />
            <button className="w-1/3 h-full" onClick={() => viewingStory < mockStories.length - 1 ? setViewingStory(viewingStory + 1) : setViewingStory(null)} />
          </div>

          {/* Caption */}
          <div className="absolute bottom-20 left-4 right-4 z-20">
            <p className="text-white" style={{ fontSize: "14px", textShadow: "0 1px 3px rgba(0,0,0,0.5)" }} dangerouslySetInnerHTML={{ __html: currentStory.caption }} />
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1">
                <Eye size={12} color="rgba(255,255,255,0.6)" />
                <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.6)" }}>{currentStory.views}</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart size={12} color="rgba(255,255,255,0.6)" />
                <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.6)" }}>{currentStory.likes + (storyLiked.includes(currentStory.id) ? 1 : 0)}</span>
              </div>
            </div>
          </div>

          {/* Bottom actions */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center gap-2">
            <input
              type="text"
              value={reply}
              onChange={e => setReply(e.target.value)}
              placeholder="Envoyer un message..."
              className="flex-1 rounded-full px-4 py-2.5 outline-none"
              style={{ fontSize: "12px", backgroundColor: "rgba(255,255,255,0.12)", color: "#FFF", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}
            />
            <button onClick={() => toggleLikeStory(currentStory.id)} className="rounded-full w-10 h-10 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.12)" }}>
              <Heart size={20} color={storyLiked.includes(currentStory.id) ? accent : "#FFF"} fill={storyLiked.includes(currentStory.id) ? accent : "none"} />
            </button>
            <button className="rounded-full w-10 h-10 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.12)" }}>
              <Send size={18} color="#FFF" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Stories feed ──
  return (
    <div className="max-w-[600px] mx-auto px-4 py-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 style={{ fontSize: "20px", color: "#1A1A1A", fontFamily: "'Playfair Display', serif" }}>Stories</h2>
        <div className="flex items-center gap-1" style={{ fontSize: "10px", color: "#9B9285" }}>
          <Clock size={12} />
          <span dangerouslySetInnerHTML={{ __html: "Visibles 24h" }} />
        </div>
      </div>

      {/* Story circles (horizontal) */}
      <div className="flex gap-4 overflow-x-auto pb-4 mb-4" style={{ scrollbarWidth: "none" }}>
        {/* My story */}
        <div className="flex-shrink-0 text-center cursor-pointer">
          <div className="relative mx-auto" style={{ width: "68px", height: "68px" }}>
            <div className="rounded-full overflow-hidden w-full h-full" style={{ border: "2px dashed #E8E2D8" }}>
              <ImageWithFallback src="https://images.unsplash.com/photo-1625761595359-fc2fad031dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwbmF0dXJhbCUyMGhhaXIlMjBwaG9uZSUyMHNtaWxpbmd8ZW58MXx8fHwxNzc0MzE2MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="" className="w-full h-full object-cover opacity-60" />
            </div>
            <div className="absolute bottom-0 right-0 rounded-full w-6 h-6 flex items-center justify-center" style={{ backgroundColor: accent, border: "2px solid #FFF" }}>
              <Plus size={12} color="#FFF" />
            </div>
          </div>
          <span className="block mt-1" style={{ fontSize: "10px", color: "#6B6355" }}>Ma story</span>
        </div>
        {/* Others */}
        {storyGroups.map((group) => (
          <div key={group.profileId} className="flex-shrink-0 text-center cursor-pointer" onClick={() => {
            const idx = mockStories.findIndex(s => s.profileId === group.profileId);
            if (idx >= 0) setViewingStory(idx);
          }}>
            <div className="mx-auto" style={{ width: "68px", height: "68px" }}>
              <div className="rounded-full overflow-hidden w-full h-full p-[3px]" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})` }}>
                <div className="rounded-full overflow-hidden w-full h-full" style={{ border: "2px solid #FFF" }}>
                  <ImageWithFallback src={group.profile.image} alt={group.profile.name} className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            <span className="block mt-1" style={{ fontSize: "10px", color: "#6B6355" }} dangerouslySetInnerHTML={{ __html: group.profile.name }} />
          </div>
        ))}
      </div>

      {/* Stories feed (card view) */}
      <h3 className="mb-3" style={{ fontSize: "15px", color: "#1A1A1A" }} dangerouslySetInnerHTML={{ __html: "Stories r&eacute;centes" }} />
      <div className="grid grid-cols-2 gap-3">
        {mockStories.map((story, i) => {
          const profile = mockProfiles.find(p => p.id === story.profileId);
          if (!profile) return null;
          return (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setViewingStory(i)}
              className="rounded-2xl overflow-hidden cursor-pointer group"
              style={{ border: "1px solid #E8E2D8" }}
            >
              <div className="relative" style={{ height: "220px" }}>
                <ImageWithFallback src={story.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                {/* Profile avatar */}
                <div className="absolute top-2.5 left-2.5">
                  <div className="rounded-full overflow-hidden p-[2px]" style={{ background: `linear-gradient(135deg, ${accent}, ${gold})`, width: "30px", height: "30px" }}>
                    <div className="rounded-full overflow-hidden w-full h-full" style={{ border: "1.5px solid #FFF" }}>
                      <ImageWithFallback src={profile.image} alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
                {/* Time */}
                <div className="absolute top-2.5 right-2.5">
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: "8px", backgroundColor: "rgba(0,0,0,0.4)", color: "rgba(255,255,255,0.8)", backdropFilter: "blur(4px)" }}>{story.time}</span>
                </div>
                {/* Bottom */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <span className="text-white block mb-0.5" style={{ fontSize: "11px", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: profile.name }} />
                  <p className="text-white/80 truncate" style={{ fontSize: "10px" }} dangerouslySetInnerHTML={{ __html: story.caption }} />
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-0.5">
                      <Eye size={10} color="rgba(255,255,255,0.6)" />
                      <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.6)" }}>{story.views}</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <Heart size={10} color="rgba(255,255,255,0.6)" />
                      <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.6)" }}>{story.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Create story CTA */}
      <div className="mt-6 rounded-2xl p-5 text-center" style={{ border: `2px dashed ${accent}30`, backgroundColor: `${accent}05` }}>
        <Camera size={28} color={accent} className="mx-auto mb-2" />
        <h4 style={{ fontSize: "14px", color: "#1A1A1A", marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: "Partagez votre moment" }} />
        <p style={{ fontSize: "11px", color: "#9B9285", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: "Publiez une story pour partager votre quotidien avec vos matchs et admirateurs. Visible pendant 24h." }} />
        <button className="rounded-full px-6 py-2.5 mt-3 text-white" style={{ backgroundColor: accent, fontSize: "12px", fontWeight: 700 }}>
          <span dangerouslySetInnerHTML={{ __html: "Cr&eacute;er une story" }} />
        </button>
      </div>
    </div>
  );
}
