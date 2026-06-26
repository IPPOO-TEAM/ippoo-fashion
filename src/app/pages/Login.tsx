import React from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Instagram, ChevronLeft, AlertCircle } from "lucide-react";
import { loginSchema, registerSchema, newsletterSchema } from "../utils/validation";
import { useAuth } from "../contexts/AuthContext";
import { SEO } from "../components/SEO";
import figGoldenSunglasses from "figma:asset/fed50f3caa586447f07113c1e72d61a4b59d06be.png";
import figTwoWomen from "figma:asset/9191ce9de5efb1813bbc422666f3cba5208ad70f.png";
import { EditableSection } from "../components/cms/EditableSection";

type AuthMode = "login" | "register" | "forgot";

export function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, register } = useAuth();
  const initialMode = (searchParams.get("mode") === "register" ? "register" : "login") as AuthMode;
  const [mode, setMode] = React.useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  // Form states
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState("");
  const [acceptTerms, setAcceptTerms] = React.useState(false);
  const [resetSent, setResetSent] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validate = (): boolean => {
    let result;
    if (mode === "login") {
      result = loginSchema.safeParse({ email, password });
    } else if (mode === "register") {
      const parts = name.trim().split(/\s+/);
      result = registerSchema.safeParse({
        prenom: parts[0] || "",
        nom: parts.slice(1).join(" ") || parts[0] || "",
        email,
        telephone: "0000000000",
        password,
        confirmPassword: password,
        terms: acceptTerms as true,
      });
    } else {
      result = newsletterSchema.safeParse({ email });
    }
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const path = issue.path.join(".") || "_form";
        // Map register's "nom"/"prenom" errors back onto "name"
        const key = path === "nom" || path === "prenom" ? "name" : path;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      if (mode === "forgot") {
        await new Promise((r) => setTimeout(r, 800));
        setResetSent(true);
      } else if (mode === "login") {
        const res = await login(email, password);
        if (!res.ok) {
          setErrors({ _form: res.error || "Connexion impossible" });
          return;
        }
        navigate("/");
      } else {
        const res = await register({ email, password, name });
        if (!res.ok) {
          setErrors({ _form: res.error || "Inscription impossible" });
          return;
        }
        navigate("/");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const FieldError = ({ name: field }: { name: string }) =>
    errors[field] ? (
      <p
        className="flex items-center gap-1 text-[#EF4444] mt-1.5"
        style={{ fontSize: "11px" }}
        role="alert"
      >
        <AlertCircle size={12} aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null;

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setResetSent(false);
    setShowPassword(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <EditableSection pageId="login" slotId="hero" />
      <SEO
        title={mode === "register" ? "Créer un compte" : "Connexion"}
        description="Connectez-vous à votre compte IPPOO Fashion ou créez-en un en quelques secondes."
        noindex
      />
      {/* Left side - Visual */}
      <div className="hidden lg:block lg:w-[55%] relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <ImageWithFallback
              src={mode === "register" ? figTwoWomen : figGoldenSunglasses}
              alt="IPPOO Fashion"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />

        {/* Content on image */}
        <div className="absolute inset-0 flex flex-col justify-between p-10 lg:p-14">
          {/* Top - Logo */}
          <div>
            <Link to="/">
              <h1
                className="text-white uppercase m-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "32px",
                  letterSpacing: "0.18em",
                  lineHeight: 1,
                  fontWeight: 700,
                }}
              >
                IPPOO
              </h1>
              <span
                className="text-[#D4B68A] uppercase block mt-0.5"
                style={{ fontSize: "9px", letterSpacing: "0.45em", fontWeight: 700 }}
              >
                Fashion
              </span>
            </Link>
          </div>

          {/* Center - Editorial quote */}
          <div className="max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="w-10 h-[1px] bg-[#D4B68A] mb-6" />
                {mode === "login" && (
                  <>
                    <h2
                      className="text-white m-0 mb-4"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(26px, 3vw, 36px)",
                        lineHeight: 1.2,
                        letterSpacing: "0.02em",
                        fontWeight: 700,
                      }}
                    >
                      Retrouvez votre univers mode africaine
                    </h2>
                    <p className="text-white/50" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                      Connectez-vous pour acceder a vos favoris, vos boutiques sauvegardees et votre
                      fil d'inspiration personnalise.
                    </p>
                  </>
                )}
                {mode === "register" && (
                  <>
                    <h2
                      className="text-white m-0 mb-4"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(26px, 3vw, 36px)",
                        lineHeight: 1.2,
                        letterSpacing: "0.02em",
                        fontWeight: 700,
                      }}
                    >
                      Rejoignez la communaute IPPOO
                    </h2>
                    <p className="text-white/50" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                      Creez votre compte et plongez dans l'univers de la mode africaine : tendances,
                      boutiques, inspirations et bien plus encore.
                    </p>
                  </>
                )}
                {mode === "forgot" && (
                  <>
                    <h2
                      className="text-white m-0 mb-4"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(26px, 3vw, 36px)",
                        lineHeight: 1.2,
                        letterSpacing: "0.02em",
                        fontWeight: 700,
                      }}
                    >
                      Recuperez votre acces
                    </h2>
                    <p className="text-white/50" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                      Pas de souci, nous allons vous envoyer un lien de reinitialisation par email.
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-between">
            <span
              className="text-white/25 uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.2em" }}
            >
              Mode • Beaute • Culture
            </span>
            <div className="flex items-center gap-3">
              <a href="/a-propos" className="text-white/30 hover:text-white/60 transition-colors">
                <Instagram size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex flex-col min-h-screen lg:min-h-0">
        {/* Mobile header */}
        <div className="lg:hidden bg-[#1A1A1A] px-5 py-5 flex items-center justify-between">
          <Link to="/">
            <h1
              className="text-white uppercase m-0"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "22px",
                letterSpacing: "0.15em",
                lineHeight: 1,
              }}
            >
              IPPOO
            </h1>
            <span
              className="text-[#B86B5A] uppercase block mt-0.5"
              style={{ fontSize: "7px", letterSpacing: "0.4em" }}
            >
              Fashion
            </span>
          </Link>
          <Link
            to="/"
            className="text-white/50 hover:text-white transition-colors flex items-center gap-1"
            style={{ fontSize: "11px" }}
          >
            <ChevronLeft size={14} /> Retour
          </Link>
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-center justify-center px-5 py-8 lg:px-12 xl:px-20">
          <div className="w-full max-w-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode + (resetSent ? "-sent" : "")}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Back to login (for register/forgot) */}
                {mode !== "login" && (
                  <button
                    onClick={() => switchMode("login")}
                    className="flex items-center gap-1 text-[#6B6355] hover:text-[#B86B5A] transition-colors mb-6"
                    style={{ fontSize: "12px" }}
                  >
                    <ChevronLeft size={14} /> Retour a la connexion
                  </button>
                )}

                {/* Header */}
                <div className="mb-8">
                  <span
                    className="text-[#B86B5A] uppercase tracking-[0.15em] block mb-2"
                    style={{ fontSize: "10px", fontWeight: 700 }}
                  >
                    {mode === "login"
                      ? "Connexion"
                      : mode === "register"
                      ? "Inscription"
                      : "Mot de passe oublie"}
                  </span>
                  <h2
                    className="m-0"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(24px, 4vw, 32px)",
                      lineHeight: 1.2,
                      letterSpacing: "0.02em",
                      color: "#1A1A1A",
                    }}
                  >
                    {mode === "login" && "Bon retour parmi nous"}
                    {mode === "register" && "Creer votre compte"}
                    {mode === "forgot" && (resetSent ? "Email envoye !" : "Reinitialiser")}
                  </h2>
                  {mode === "login" && (
                    <p className="text-[#6B6355] mt-2" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                      Entrez vos identifiants pour acceder a votre espace.
                    </p>
                  )}
                  {mode === "register" && (
                    <p className="text-[#6B6355] mt-2" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                      Rejoignez plus de 25 000 passionnes de mode africaine.
                    </p>
                  )}
                </div>

                {/* Reset success message */}
                {mode === "forgot" && resetSent ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-[#E8DCCB] flex items-center justify-center mx-auto mb-5">
                      <Mail size={28} className="text-[#B86B5A]" />
                    </div>
                    <p className="text-[#6B6355] mb-2" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                      Un lien de reinitialisation a ete envoye a
                    </p>
                    <p className="text-[#1A1A1A] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>
                      {email}
                    </p>
                    <p className="text-[#6B6355]/60" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                      Verifiez votre boite de reception et vos spams. Le lien est valide pendant 24 heures.
                    </p>
                    <button
                      onClick={() => switchMode("login")}
                      className="mt-6 bg-[#1A1A1A] text-white px-6 py-3 uppercase tracking-[0.12em] hover:bg-black transition-colors"
                      style={{ fontSize: "11px" }}
                    >
                      Retour a la connexion
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name field (register only) */}
                    {mode === "register" && (
                      <div>
                        <label
                          className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5"
                          style={{ fontSize: "10px" }}
                        >
                          Nom complet
                        </label>
                        <div className="relative">
                          <User
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6355]/40"
                          />
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Aminata Diallo"
                            aria-invalid={!!errors.name}
                            className={`w-full pl-10 pr-4 py-3 border bg-white focus:ring-1 focus:ring-[#B86B5A]/20 outline-none transition-all placeholder-[#6B6355]/30 ${errors.name ? "border-[#EF4444]" : "border-black/10 focus:border-[#B86B5A]"}`}
                            style={{ fontSize: "14px" }}
                          />
                        </div>
                        <FieldError name="name" />
                      </div>
                    )}

                    {/* Email */}
                    <div>
                      <label
                        className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5"
                        style={{ fontSize: "10px" }}
                      >
                        Adresse email
                      </label>
                      <div className="relative">
                        <Mail
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6355]/40"
                        />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="vous@email.com"
                          autoComplete="email"
                          aria-invalid={!!errors.email}
                          className={`w-full pl-10 pr-4 py-3 border bg-white focus:ring-1 focus:ring-[#B86B5A]/20 outline-none transition-all placeholder-[#6B6355]/30 ${errors.email ? "border-[#EF4444]" : "border-black/10 focus:border-[#B86B5A]"}`}
                          style={{ fontSize: "14px" }}
                        />
                      </div>
                      <FieldError name="email" />
                    </div>

                    {/* Password (not for forgot) */}
                    {mode !== "forgot" && (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            className="text-[#6B6355] uppercase tracking-[0.1em]"
                            style={{ fontSize: "10px" }}
                          >
                            Mot de passe
                          </label>
                          {mode === "login" && (
                            <button
                              type="button"
                              onClick={() => switchMode("forgot")}
                              className="text-[#B86B5A] hover:text-[#9A5548] transition-colors"
                              style={{ fontSize: "11px" }}
                            >
                              Oublie ?
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <Lock
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6355]/40"
                          />
                          <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder={
                              mode === "register"
                                ? "Minimum 8 caracteres"
                                : "Votre mot de passe"
                            }
                            autoComplete={mode === "register" ? "new-password" : "current-password"}
                            aria-invalid={!!errors.password}
                            className={`w-full pl-10 pr-12 py-3 border bg-white focus:ring-1 focus:ring-[#B86B5A]/20 outline-none transition-all placeholder-[#6B6355]/30 ${errors.password ? "border-[#EF4444]" : "border-black/10 focus:border-[#B86B5A]"}`}
                            style={{ fontSize: "14px" }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B6355]/40 hover:text-[#6B6355] transition-colors"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                        <FieldError name="password" />
                        {mode === "register" && (
                          <div className="flex gap-1 mt-2">
                            {[1, 2, 3, 4].map((i) => (
                              <div
                                key={i}
                                className="flex-1 h-[2px] rounded-full transition-colors"
                                style={{
                                  backgroundColor:
                                    password.length >= i * 3
                                      ? i <= 2
                                        ? "#B86B5A"
                                        : "#D4B68A"
                                      : "#E8DCCB",
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Remember me / Terms */}
                    {mode === "login" && (
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="remember"
                          className="w-4 h-4 accent-[#B86B5A] border-[#6B6355]/20"
                        />
                        <label
                          htmlFor="remember"
                          className="text-[#6B6355]"
                          style={{ fontSize: "12px" }}
                        >
                          Se souvenir de moi
                        </label>
                      </div>
                    )}

                    {mode === "register" && (
                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          id="terms"
                          checked={acceptTerms}
                          onChange={(e) => setAcceptTerms(e.target.checked)}
                          aria-invalid={!!errors.terms}
                          className="w-4 h-4 mt-0.5 accent-[#B86B5A] border-[#6B6355]/20"
                        />
                        <label
                          htmlFor="terms"
                          className="text-[#6B6355]"
                          style={{ fontSize: "12px", lineHeight: 1.5 }}
                        >
                          J'accepte les{" "}
                          <a href="/a-propos" className="text-[#B86B5A] underline">
                            conditions d'utilisation
                          </a>{" "}
                          et la{" "}
                          <a href="/a-propos" className="text-[#B86B5A] underline">
                            politique de confidentialite
                          </a>
                        </label>
                        </div>
                    )}
                    {mode === "register" && <FieldError name="terms" />}

                    {errors._form && (
                      <div
                        className="flex items-start gap-2 bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444] px-3 py-2.5"
                        role="alert"
                        style={{ fontSize: "12px" }}
                      >
                        <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{errors._form}</span>
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-[#1A1A1A] text-white py-3.5 uppercase tracking-[0.12em] hover:bg-black transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                      style={{ fontSize: "12px" }}
                    >
                      {isLoading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                      ) : (
                        <>
                          {mode === "login" && "Se connecter"}
                          {mode === "register" && "Creer mon compte"}
                          {mode === "forgot" && "Envoyer le lien"}
                          <ArrowRight size={14} />
                        </>
                      )}
                    </button>

                    {/* Social login (login & register) */}
                    {mode !== "forgot" && (
                      <>
                        <div className="flex items-center gap-4 my-6">
                          <div className="flex-1 h-[1px] bg-black/8" />
                          <span
                            className="text-[#6B6355]/50 uppercase"
                            style={{ fontSize: "10px", letterSpacing: "0.1em" }}
                          >
                            Ou continuer avec
                          </span>
                          <div className="flex-1 h-[1px] bg-black/8" />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            className="border border-black/10 py-3 hover:bg-[#F5F0EB] transition-colors flex items-center justify-center gap-2"
                            style={{ fontSize: "12px" }}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                                fill="#4285F4"
                              />
                              <path
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                fill="#34A853"
                              />
                              <path
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                fill="#FBBC05"
                              />
                              <path
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                fill="#EA4335"
                              />
                            </svg>
                            Google
                          </button>
                          <button
                            type="button"
                            className="border border-black/10 py-3 hover:bg-[#F5F0EB] transition-colors flex items-center justify-center gap-2"
                            style={{ fontSize: "12px" }}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="#1A1A1A">
                              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                            </svg>
                            Apple
                          </button>
                        </div>
                      </>
                    )}
                  </form>
                )}

                {/* Switch mode */}
                <div className="mt-8 pt-6 border-t border-black/5 text-center">
                  {mode === "login" ? (
                    <p className="text-[#6B6355]" style={{ fontSize: "13px" }}>
                      Pas encore de compte ?{" "}
                      <button
                        onClick={() => switchMode("register")}
                        className="text-[#B86B5A] hover:text-[#9A5548] transition-colors"
                        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                      >
                        S'inscrire gratuitement
                      </button>
                    </p>
                  ) : mode === "register" ? (
                    <p className="text-[#6B6355]" style={{ fontSize: "13px" }}>
                      Deja un compte ?{" "}
                      <button
                        onClick={() => switchMode("login")}
                        className="text-[#B86B5A] hover:text-[#9A5548] transition-colors"
                        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                      >
                        Se connecter
                      </button>
                    </p>
                  ) : null}
                </div>

                {/* Desktop: back to site link */}
                <div className="hidden lg:block text-center mt-4">
                  <Link
                    to="/"
                    className="text-[#6B6355]/40 hover:text-[#6B6355] transition-colors inline-flex items-center gap-1"
                    style={{ fontSize: "11px" }}
                  >
                    <ChevronLeft size={12} /> Continuer sans compte
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="px-5 lg:px-12 xl:px-20 py-4 border-t border-black/5 flex items-center justify-between">
          <span className="text-[#6B6355]/30" style={{ fontSize: "10px" }}>
            &copy; 2026 IPPOO Fashion
          </span>
          <div className="flex gap-4">
            <a href="/a-propos" className="text-[#6B6355]/30 hover:text-[#6B6355] transition-colors" style={{ fontSize: "10px" }}>
              Aide
            </a>
            <a href="/a-propos" className="text-[#6B6355]/30 hover:text-[#6B6355] transition-colors" style={{ fontSize: "10px" }}>
              Confidentialite
            </a>
            <a href="/a-propos" className="text-[#6B6355]/30 hover:text-[#6B6355] transition-colors" style={{ fontSize: "10px" }}>
              Conditions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}