import React from "react";
import { useNavigate, useParams } from "react-router";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { ArrowLeft, Send, Phone, Video, MoreVertical, Image, Mic, Smile, BadgeCheck } from "lucide-react";
import { accent, gold, mockProfiles, mockConversations } from "./rencontreData";

export function RencontreChat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const profileId = parseInt(id || "1");
  const profile = mockProfiles.find(p => p.id === profileId) || mockProfiles[0];
  const convo = mockConversations.find(c => c.profileId === profileId);

  const [messages, setMessages] = React.useState(convo?.messages || [
    { from: "them" as const, text: `Salut ! Ravie de te conna&icirc;tre ici.`, time: "10:00" },
  ]);
  const [input, setInput] = React.useState("");
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
    setMessages(prev => [...prev, { from: "me", text: input, time }]);
    setInput("");
    // Simulate reply
    setTimeout(() => {
      const replies = [
        "C'est vraiment int&eacute;ressant !",
        "J'aimerais en savoir plus sur toi.",
        "On a beaucoup de points communs !",
        "Tu connais le march&eacute; artisanal pr&egrave;s de chez moi ?",
        "Je suis disponible ce weekend si tu veux.",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      const replyTime = new Date();
      setMessages(prev => [...prev, { from: "them", text: reply, time: `${replyTime.getHours()}:${String(replyTime.getMinutes()).padStart(2, "0")}` }]);
    }, 1500 + Math.random() * 2000);
  };

  return (
    <div className="max-w-[600px] mx-auto flex flex-col" style={{ height: "calc(100vh - 70px)" }}>
      {/* Chat header */}
      <div className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: "#FFF", borderBottom: "1px solid #E8E2D8" }}>
        <button onClick={() => navigate("/rencontre/messagerie")} className="flex-shrink-0">
          <ArrowLeft size={20} color="#1A1A1A" />
        </button>
        <div className="flex items-center gap-2.5 flex-1 cursor-pointer" onClick={() => navigate(`/rencontre/profil/${profile.id}`)}>
          <div className="relative" style={{ width: "38px", height: "38px" }}>
            <div className="rounded-full overflow-hidden w-full h-full">
              <ImageWithFallback src={profile.image} alt={profile.name} className="w-full h-full object-cover" />
            </div>
            {profile.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#22C55E", border: "2px solid white" }} />}
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span style={{ fontSize: "13px", color: "#1A1A1A", fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: profile.name }} />
              {profile.verified && <BadgeCheck size={13} color={gold} />}
            </div>
            <span style={{ fontSize: "10px", color: profile.online ? "#22C55E" : "#9B9285" }}>
              {profile.online ? "En ligne" : "Hors ligne"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button><Phone size={18} color="#6B6355" /></button>
          <button><Video size={18} color="#6B6355" /></button>
          <button><MoreVertical size={18} color="#6B6355" /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ scrollbarWidth: "thin" }}>
        {/* Date separator */}
        <div className="flex items-center gap-3 my-2">
          <div className="flex-1 h-px" style={{ backgroundColor: "#E8E2D8" }} />
          <span style={{ fontSize: "9px", color: "#9B9285" }}>Aujourd'hui</span>
          <div className="flex-1 h-px" style={{ backgroundColor: "#E8E2D8" }} />
        </div>

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
            {msg.from === "them" && (
              <div className="rounded-full overflow-hidden flex-shrink-0 mr-2 mt-1" style={{ width: "28px", height: "28px" }}>
                <ImageWithFallback src={profile.image} alt="" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="max-w-[75%]">
              <div className="rounded-2xl px-3.5 py-2.5" style={{
                backgroundColor: msg.from === "me" ? accent : "#FFFFFF",
                color: msg.from === "me" ? "#FFF" : "#1A1A1A",
                borderBottomRightRadius: msg.from === "me" ? "4px" : "16px",
                borderBottomLeftRadius: msg.from === "them" ? "4px" : "16px",
                border: msg.from === "them" ? "1px solid #E8E2D8" : "none",
              }}>
                <p style={{ fontSize: "13px", lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: msg.text }} />
              </div>
              <span className={`block mt-0.5 ${msg.from === "me" ? "text-right" : "text-left"}`} style={{ fontSize: "9px", color: "#9B9285" }}>{msg.time}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3" style={{ backgroundColor: "#FFF", borderTop: "1px solid #E8E2D8" }}>
        <div className="flex items-center gap-2">
          <button className="flex-shrink-0"><Smile size={20} color="#9B9285" /></button>
          <button className="flex-shrink-0"><Image size={20} color="#9B9285" /></button>
          <button className="flex-shrink-0"><Mic size={20} color="#9B9285" /></button>
          <div className="flex-1 relative">
            <input
              type="text" value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") sendMessage(); }}
              placeholder="Votre message..."
              className="w-full px-4 py-2.5 rounded-full border outline-none transition-colors focus:border-[#D4523A]"
              style={{ fontSize: "12px", borderColor: "#E8E2D8" }}
            />
          </div>
          <button onClick={sendMessage} className="rounded-full w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: input.trim() ? accent : "#E8E2D8" }}>
            <Send size={16} color="#FFF" />
          </button>
        </div>
      </div>
    </div>
  );
}
