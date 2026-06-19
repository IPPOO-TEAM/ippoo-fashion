import React from "react";
import { X, Mail, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "../utils/motion-shim";

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewsletterModal({ isOpen, onClose }: NewsletterModalProps) {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || loading) return;

    setLoading(true);
    // Simuler un appel API
    await new Promise(resolve => setTimeout(resolve, 1200));
    setLoading(false);
    setSubscribed(true);

    // Reset apr&egrave;s 3 secondes
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
      onClose();
    }, 3000);
  };

  React.useEffect(() => {
    if (!isOpen) {
      setEmail("");
      setSubscribed(false);
      setLoading(false);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 z-[100]"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[500px] bg-white z-[101] shadow-2xl"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-br from-[#D4523A] to-[#B8432E] px-6 py-8 text-white">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="uppercase tracking-[0.15em] m-0" style={{ fontSize: "18px", fontWeight: 800 }}>
                    Newsletter
                  </h3>
                  <p className="text-white/80 m-0" style={{ fontSize: "11px" }}>
                    IPPOO FASHION
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="px-6 py-8">
              {!subscribed ? (
                <>
                  <h4 className="text-[#1A1A1A] mb-3" style={{ fontSize: "16px", fontWeight: 700 }}>
                    Rejoignez notre communaut&eacute;
                  </h4>
                  <p className="text-[#6B6355] mb-6" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                    Recevez chaque semaine les derni&egrave;res tendances, nos s&eacute;lections exclusives,
                    des conseils mode et les meilleures offres de nos boutiques partenaires.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="newsletter-email" className="block text-[#1A1A1A] mb-2" style={{ fontSize: "12px", fontWeight: 600 }}>
                        Adresse email
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="votre@email.com"
                        required
                        className="w-full px-4 py-3 border border-black/15 text-[#1A1A1A] placeholder-[#6B6355]/40 focus:outline-none focus:border-[#D4523A] transition-colors"
                        style={{ fontSize: "14px" }}
                        disabled={loading}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#D4523A] text-white py-3.5 uppercase tracking-[0.12em] hover:bg-[#B8432E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ fontSize: "13px", fontWeight: 700 }}
                    >
                      {loading ? "Inscription en cours..." : "S'abonner"}
                    </button>

                    <p className="text-[#6B6355]/70 text-center" style={{ fontSize: "10px", lineHeight: 1.5 }}>
                      En vous inscrivant, vous acceptez de recevoir nos emails.
                      Vous pouvez vous d&eacute;sinscrire &agrave; tout moment.
                    </p>
                  </form>
                </>
              ) : (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h4 className="text-[#1A1A1A] mb-2" style={{ fontSize: "18px", fontWeight: 700 }}>
                    Merci pour votre inscription !
                  </h4>
                  <p className="text-[#6B6355]" style={{ fontSize: "13px" }}>
                    Vous recevrez bient&ocirc;t notre prochaine newsletter.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
