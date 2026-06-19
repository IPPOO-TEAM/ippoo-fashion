import React from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "../utils/motion-shim";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  ChevronRight, ChevronLeft, Shield, Lock, Check, Smartphone, QrCode,
  CreditCard, Wallet, ArrowRight, Truck, RotateCcw, X, AlertCircle,
} from "lucide-react";
import { paymentProvider, type PaymentMethod as ProviderMethod } from "../payments";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../components/CartContext";
import { createOrder } from "../data/orders";
import { SEO } from "../components/SEO";
import { EditableSection } from "../components/cms/EditableSection";
import {
  MoovLogo, MtnLogo, CeltisLogo, WaveLogo, OrangeLogo,
  VisaLogo, MastercardLogo, IppooCashLogo, QrPaymentLogo
} from "../components/payment/PaymentLogos";

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

type PaymentMethod = "ippoo-cash" | "mobile-money" | "qr-code" | "visa" | "mastercard";

// Mobile Money Operators for Benin
const mobileMoneyOperators = [
  { id: "moov", name: "MOOV MONEY", color: "#0066CC", bgColor: "#E6F2FF", Logo: MoovLogo },
  { id: "mtn", name: "MTN MONEY", color: "#FFCB05", bgColor: "#FFF9E6", textColor: "#1A1A1A", Logo: MtnLogo },
  { id: "celtis", name: "CELTIS CASH", color: "#00A86B", bgColor: "#E6F7F0", Logo: CeltisLogo },
  { id: "wave", name: "WAVE", color: "#00C9A7", bgColor: "#E6FBF7", Logo: WaveLogo },
  { id: "orange", name: "ORANGE MONEY", color: "#FF6600", bgColor: "#FFF0E6", Logo: OrangeLogo },
];

const paymentMethods: { id: PaymentMethod; name: string; desc: string; icon: React.ReactNode; Logo?: React.ComponentType<{ size?: number }>; color: string; fees: string }[] = [
  {
    id: "ippoo-cash",
    name: "IPPOO Cash",
    desc: "Payez avec votre solde IPPOO Cash. Rapide et sans frais.",
    icon: <Wallet size={22} />,
    Logo: IppooCashLogo,
    color: "#B86B5A",
    fees: "Gratuit",
  },
  {
    id: "mobile-money",
    name: "Mobile Money",
    desc: "MOOV, MTN, CELTIS, WAVE, ORANGE - Tous operateurs beninois acceptes.",
    icon: <Smartphone size={22} />,
    color: "#F97316",
    fees: "Gratuit",
  },
  {
    id: "qr-code",
    name: "QR Code",
    desc: "Scannez le QR code avec votre application bancaire ou mobile money.",
    icon: <QrCode size={22} />,
    Logo: QrPaymentLogo,
    color: "#0066FF",
    fees: "Gratuit",
  },
  {
    id: "visa",
    name: "Visa",
    desc: "Paiement securise par carte Visa. Debit ou credit accepte.",
    icon: <CreditCard size={22} />,
    Logo: VisaLogo,
    color: "#1A1F71",
    fees: "1.5%",
  },
  {
    id: "mastercard",
    name: "Mastercard",
    desc: "Paiement securise par carte Mastercard. Debit ou credit accepte.",
    icon: <CreditCard size={22} />,
    Logo: MastercardLogo,
    color: "#EB001B",
    fees: "1.5%",
  },
];

export function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as {
    productName?: string; productImage?: string; productPrice?: number; productBrand?: string; qty?: number;
    cartItems?: { name: string; brand: string; image?: string; qty: number; unitPrice: number }[];
  } | null;

  const lineItems = state?.cartItems && state.cartItems.length > 0
    ? state.cartItems
    : [{
        name: state?.productName || "Produit IPPOO",
        brand: state?.productBrand || "IPPOO Fashion",
        image: state?.productImage || "",
        qty: state?.qty || 1,
        unitPrice: state?.productPrice || 0,
      }];

  const productName = lineItems[0].name;
  const productImage = lineItems[0].image || "";
  const productPrice = lineItems[0].unitPrice;
  const productBrand = lineItems[0].brand;
  const qty = lineItems[0].qty;
  const isCart = lineItems.length > 1;

  const [selectedMethod, setSelectedMethod] = React.useState<PaymentMethod | null>(null);
  const [step, setStep] = React.useState<"method" | "details" | "confirm">("method");
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [orderComplete, setOrderComplete] = React.useState(false);
  const [paymentError, setPaymentError] = React.useState<string | null>(null);
  const [orderReference, setOrderReference] = React.useState<string | null>(null);
  const { user } = useAuth();
  const { clearCart } = useCart();

  // Form states
  const [phone, setPhone] = React.useState("");
  const [selectedOperator, setSelectedOperator] = React.useState<string | null>(null);
  const [cardNumber, setCardNumber] = React.useState("");
  const [cardExpiry, setCardExpiry] = React.useState("");
  const [cardCvc, setCardCvc] = React.useState("");
  const [cardName, setCardName] = React.useState("");

  const subtotal = lineItems.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const shipping = subtotal > 50000 ? 0 : 2500;
  const feesRate = selectedMethod === "visa" || selectedMethod === "mastercard" ? 0.015 : 0;
  const fees = Math.round(subtotal * feesRate);
  const total = subtotal + shipping + fees;

  const mapMethod = (m: PaymentMethod): ProviderMethod => {
    switch (m) {
      case "mobile-money": return "orange-money";
      case "visa":
      case "mastercard": return "card";
      case "ippoo-cash":
      case "qr-code":
      default: return "wave";
    }
  };

  const handlePay = async () => {
    if (!selectedMethod) return;
    setIsProcessing(true);
    setPaymentError(null);
    try {
      const result = await paymentProvider.createPayment({
        amount: total,
        currency: "XOF",
        method: mapMethod(selectedMethod),
        customer: {
          name: user?.name || cardName || "Client IPPOO",
          email: user?.email || "client@ippoo.shop",
          phone: phone || user?.phone || "",
        },
        description: `${productName} x${qty}`,
        metadata: { productName, productBrand, qty: String(qty) },
      });
      if (result.ok) {
        // Hosted-checkout providers (CinetPay) return a redirectUrl.
        if (result.intent.redirectUrl) {
          const order = createOrder({
            intent: result.intent,
            userEmail: user?.email || null,
            subtotal, shipping, fees, total,
            items: lineItems.map((i) => ({ name: i.name, brand: i.brand, image: i.image, qty: i.qty, unitPrice: i.unitPrice })),
          });
          clearCart();
          window.location.href = result.intent.redirectUrl;
          return;
        }
        const order = createOrder({
          intent: result.intent,
          userEmail: user?.email || null,
          subtotal,
          shipping,
          fees,
          total,
          items: lineItems.map((i) => ({ name: i.name, brand: i.brand, image: i.image, qty: i.qty, unitPrice: i.unitPrice })),
        });
        setOrderReference(order.reference);
        clearCart();
        setOrderComplete(true);
      } else {
        setPaymentError(result.error);
      }
    } catch (err) {
      setPaymentError(err instanceof Error ? err.message : "Erreur de paiement");
    } finally {
      setIsProcessing(false);
    }
  };

  // Order complete
  if (orderComplete) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <EditableSection pageId="checkout" slotId="hero" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full text-center py-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check size={36} className="text-white" />
          </motion.div>
          <h1 className="m-0 mb-3 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}>
            Commande confirmee !
          </h1>
          <p className="text-[#6B6355] mb-2" style={{ fontSize: "14px", lineHeight: 1.7 }}>
            Merci pour votre achat. Votre commande <strong style={{ fontWeight: 700 }}>#{orderReference || Math.floor(Math.random() * 900000 + 100000)}</strong> a ete validee.
          </p>
          <p className="text-[#6B6355] mb-8" style={{ fontSize: "13px" }}>
            Un email de confirmation a ete envoye avec les details de suivi.
          </p>

          <div className="bg-[#F5F0EB] p-5 mb-8 text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span className="text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>Resume</span>
            </div>
            <p className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>{productName}</p>
            <p className="text-[#6B6355] m-0 mb-3" style={{ fontSize: "12px" }}>Quantite : {qty} | {paymentMethods.find(m => m.id === selectedMethod)?.name}</p>
            <p className="text-[#1A1A1A] m-0" style={{ fontSize: "18px", fontWeight: 700 }}>{formatFCFA(total)}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/catalogue"
              className="flex-1 bg-[#1A1A1A] text-white py-3 uppercase tracking-[0.12em] text-center hover:bg-black transition-colors"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              Continuer le shopping
            </Link>
            <Link
              to="/"
              className="flex-1 border border-black/10 text-[#1A1A1A] py-3 uppercase tracking-[0.12em] text-center hover:bg-[#F5F0EB] transition-colors"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              Retour a l'accueil
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div>
      <SEO title="Paiement" description="Finalisez votre commande en toute sécurité." noindex />
      {/* Breadcrumb */}
      <div className="border-b border-black/5">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-2 text-[#6B6355]" style={{ fontSize: "11px" }}>
          <Link to="/" className="hover:text-[#B86B5A] transition-colors">Accueil</Link>
          <ChevronRight size={10} />
          <span className="text-[#1A1A1A]" style={{ fontWeight: 700 }}>Paiement</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-8 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left: Payment */}
          <div className="lg:col-span-2">
            {/* Steps indicator */}
            <div className="flex items-center gap-3 mb-8">
              {[
                { key: "method", label: "Methode" },
                { key: "details", label: "Details" },
                { key: "confirm", label: "Confirmation" },
              ].map((s, i) => (
                <React.Fragment key={s.key}>
                  {i > 0 && <div className="flex-1 h-[1px] bg-black/10" />}
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center"
                      style={{
                        fontSize: "11px", fontWeight: 700,
                        backgroundColor: step === s.key || (step === "details" && i === 0) || (step === "confirm" && i <= 1) ? "#B86B5A" : "#E8DCCB",
                        color: step === s.key || (step === "details" && i === 0) || (step === "confirm" && i <= 1) ? "#FFF" : "#6B6355",
                      }}
                    >
                      {(step === "details" && i === 0) || (step === "confirm" && i <= 1) ? <Check size={12} /> : i + 1}
                    </div>
                    <span className="hidden sm:block text-[#6B6355]" style={{ fontSize: "11px", fontWeight: 700 }}>{s.label}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {/* STEP 1: Choose payment method */}
              {step === "method" && (
                <motion.div key="method" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
                  <h2 className="m-0 mb-2 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px" }}>
                    Choisissez votre mode de paiement
                  </h2>
                  <p className="text-[#6B6355] mb-6" style={{ fontSize: "13px" }}>
                    Tous les paiements sont securises et chiffres.
                  </p>

                  <div className="space-y-3">
                    {paymentMethods.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setSelectedMethod(m.id)}
                        className={`w-full text-left p-4 lg:p-5 border-2 transition-all flex items-start gap-4 ${
                          selectedMethod === m.id
                            ? "border-[#B86B5A] bg-[#B86B5A]/5 shadow-md"
                            : "border-black/8 hover:border-black/20 bg-white hover:shadow-sm"
                        }`}
                      >
                        <div className="shrink-0 flex items-center justify-center">
                          {m.Logo ? <m.Logo size={50} /> : (
                            <div
                              className="w-11 h-11 rounded-full flex items-center justify-center"
                              style={{ backgroundColor: m.color + "15", color: m.color }}
                            >
                              {m.icon}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[#1A1A1A]" style={{ fontSize: "15px", fontWeight: 700 }}>{m.name}</span>
                              {m.id === "mobile-money" && (
                                <span className="text-[14px]">🇧🇯</span>
                              )}
                            </div>
                            <span
                              className="px-2 py-0.5 uppercase tracking-[0.1em]"
                              style={{
                                fontSize: "9px", fontWeight: 700,
                                backgroundColor: m.fees === "Gratuit" ? "#10B981" + "15" : "#F97316" + "15",
                                color: m.fees === "Gratuit" ? "#10B981" : "#F97316",
                              }}
                            >
                              {m.fees === "Gratuit" ? "Sans frais" : `Frais ${m.fees}`}
                            </span>
                          </div>
                          <p className="text-[#6B6355] m-0 mb-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{m.desc}</p>

                          {/* Mobile Money logos preview */}
                          {m.id === "mobile-money" && (
                            <div className="flex items-center gap-2 flex-wrap">
                              {mobileMoneyOperators.map(op => (
                                <div key={op.id} className="flex items-center">
                                  <op.Logo size={28} />
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Card logos preview */}
                          {(m.id === "visa" || m.id === "mastercard") && m.Logo && (
                            <div className="flex items-center gap-2">
                              <m.Logo size={45} />
                              <span style={{ fontSize: "9px", color: "#6B6355" }}>Debit &amp; Credit</span>
                            </div>
                          )}
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 shrink-0 mt-1 flex items-center justify-center ${
                          selectedMethod === m.id ? "border-[#B86B5A] bg-[#B86B5A]" : "border-black/15"
                        }`}>
                          {selectedMethod === m.id && <Check size={10} className="text-white" />}
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => selectedMethod && setStep("details")}
                    disabled={!selectedMethod}
                    className="w-full mt-6 bg-[#B86B5A] text-white py-3.5 uppercase tracking-[0.12em] hover:bg-[#9A5548] transition-colors flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontSize: "12px", fontWeight: 700 }}
                  >
                    Continuer <ArrowRight size={14} />
                  </button>
                </motion.div>
              )}

              {/* STEP 2: Payment details */}
              {step === "details" && (
                <motion.div key="details" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
                  <button onClick={() => setStep("method")} className="flex items-center gap-1 text-[#6B6355] hover:text-[#B86B5A] mb-4" style={{ fontSize: "12px" }}>
                    <ChevronLeft size={14} /> Retour
                  </button>

                  <h2 className="m-0 mb-6 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px" }}>
                    {selectedMethod === "ippoo-cash" && "IPPOO Cash"}
                    {selectedMethod === "mobile-money" && "Mobile Money"}
                    {selectedMethod === "qr-code" && "QR Code"}
                    {selectedMethod === "visa" && "Carte Visa"}
                    {selectedMethod === "mastercard" && "Carte Mastercard"}
                  </h2>

                  {/* Mobile Money */}
                  {selectedMethod === "mobile-money" && (
                    <div className="space-y-5">
                      <div>
                        <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px" }}>Numero de telephone</label>
                        <div className="flex gap-2">
                          <div className="border border-black/10 px-4 py-3 bg-[#F5F0EB] text-[#1A1A1A] flex items-center gap-2" style={{ fontSize: "14px", fontWeight: 700 }}>
                            <span className="text-[16px]">🇧🇯</span>
                            <span>+229</span>
                          </div>
                          <input
                            type="tel"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            placeholder="XX XX XX XX XX"
                            maxLength={12}
                            className="flex-1 border border-black/10 px-4 py-3 outline-none focus:border-[#B86B5A] transition-colors"
                            style={{ fontSize: "14px" }}
                          />
                        </div>
                        <p className="text-[#6B6355] mt-1.5" style={{ fontSize: "10px" }}>
                          Format : XX XX XX XX XX (sans le 0)
                        </p>
                      </div>

                      <div>
                        <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-3" style={{ fontSize: "10px" }}>Choisissez votre operateur</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {mobileMoneyOperators.map(op => (
                            <button
                              key={op.id}
                              onClick={() => setSelectedOperator(op.id)}
                              className={`border-2 p-4 hover:scale-[1.02] transition-all ${
                                selectedOperator === op.id
                                  ? "border-[#B86B5A] shadow-lg"
                                  : "border-black/10 hover:border-black/20"
                              }`}
                              style={{ backgroundColor: selectedOperator === op.id ? op.bgColor : "#FFF" }}
                            >
                              <div className="flex flex-col items-center gap-3">
                                <op.Logo size={50} />
                                <span
                                  className="uppercase tracking-[0.05em] text-center"
                                  style={{
                                    fontSize: "9px",
                                    fontWeight: 800,
                                    color: op.textColor || op.color
                                  }}
                                >
                                  {op.name}
                                </span>
                              </div>
                              {selectedOperator === op.id && (
                                <div className="flex justify-center mt-2">
                                  <div className="w-6 h-6 rounded-full bg-[#B86B5A] flex items-center justify-center">
                                    <Check size={14} className="text-white" />
                                  </div>
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-[#B86B5A]/5 to-[#E8A830]/5 border-l-4 border-[#B86B5A] p-4">
                        <div className="flex items-start gap-3">
                          <Smartphone size={16} className="text-[#B86B5A] shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>
                              Comment ca marche ?
                            </p>
                            <p className="text-[#6B6355] m-0" style={{ fontSize: "10px", lineHeight: 1.6 }}>
                              1. Entrez votre numero de telephone<br />
                              2. Selectionnez votre operateur<br />
                              3. Validez la notification sur votre telephone<br />
                              4. Votre commande sera confirmee instantanement
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* IPPOO Cash */}
                  {selectedMethod === "ippoo-cash" && (
                    <div className="space-y-5">
                      <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-[#B86B5A] to-[#9A5548] text-white rounded-lg">
                        <IppooCashLogo size={60} />
                        <div className="flex-1">
                          <p className="m-0 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, opacity: 0.9 }}>
                            Mon solde
                          </p>
                          <p className="m-0" style={{ fontSize: "24px", fontWeight: 700 }}>
                            IPPOO Cash
                          </p>
                        </div>
                        <Wallet size={32} className="text-white/30" />
                      </div>

                      <div className="bg-[#B86B5A]/5 border-2 border-[#B86B5A]/20 p-6 rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[#1A1A1A] uppercase tracking-[0.1em]" style={{ fontSize: "11px", fontWeight: 700 }}>Solde disponible</span>
                          <span className="text-[#B86B5A]" style={{ fontSize: "24px", fontWeight: 700 }}>150 000 FCFA</span>
                        </div>
                        <div className="w-full bg-[#E8DCCB] h-3 rounded-full overflow-hidden mb-3">
                          <div className="bg-gradient-to-r from-[#B86B5A] to-[#E8A830] h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, (total / 150000) * 100)}%` }} />
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-[#6B6355] m-0" style={{ fontSize: "11px" }}>
                            Montant &agrave; d&eacute;duire : <span className="font-bold text-[#1A1A1A]">{formatFCFA(total)}</span>
                          </p>
                          <p className="text-[#10B981] m-0" style={{ fontSize: "11px", fontWeight: 700 }}>
                            Reste : {formatFCFA(150000 - total)}
                          </p>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-[#E8A830]/10 to-[#B86B5A]/10 border-l-4 border-[#E8A830] p-4 rounded">
                        <p className="text-[#1A1A1A] m-0" style={{ fontSize: "11px", lineHeight: 1.6 }}>
                          <strong>Paiement instantan&eacute; :</strong> Votre commande sera confirm&eacute;e imm&eacute;diatement apr&egrave;s validation.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* QR Code */}
                  {selectedMethod === "qr-code" && (
                    <div className="space-y-5">
                      <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-[#0066FF] to-[#0052CC] text-white rounded-lg">
                        <QrPaymentLogo size={60} />
                        <div className="flex-1">
                          <p className="m-0 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, opacity: 0.9 }}>
                            Paiement rapide
                          </p>
                          <p className="m-0" style={{ fontSize: "20px", fontWeight: 700 }}>
                            QR Code
                          </p>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="bg-white border-4 border-[#0066FF]/20 p-8 inline-block mx-auto rounded-2xl shadow-lg">
                          <div className="w-56 h-56 bg-white mx-auto flex items-center justify-center border-8 border-[#1A1A1A] relative" style={{ backgroundImage: "repeating-conic-gradient(#1A1A1A 0% 25%, #FFF 0% 50%)", backgroundSize: "16px 16px" }}>
                            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                              <QrPaymentLogo size={80} />
                            </div>
                          </div>
                        </div>
                        <div className="mt-5 bg-[#0066FF]/5 border border-[#0066FF]/20 p-4 rounded-lg">
                          <p className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "13px", fontWeight: 700 }}>
                            Comment scanner ?
                          </p>
                          <p className="text-[#6B6355] m-0" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                            Ouvrez votre app Mobile Money ou bancaire,<br />
                            s&eacute;lectionnez &ldquo;Payer par QR&rdquo; et scannez le code ci-dessus.
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-center gap-2 text-[#0066FF]">
                          <div className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse" />
                          <p className="m-0" style={{ fontSize: "12px", fontWeight: 700 }}>
                            Expire dans 14:59
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Visa / Mastercard */}
                  {(selectedMethod === "visa" || selectedMethod === "mastercard") && (
                    <div className="space-y-5">
                      {/* Card brand badge */}
                      <div className="flex items-center justify-between p-5 bg-gradient-to-r from-[#1A1A1A] to-[#2D2D2D] text-white rounded-lg">
                        <div className="flex items-center gap-4">
                          {selectedMethod === "visa" ? <VisaLogo size={80} /> : <MastercardLogo size={80} />}
                          <div>
                            <p className="m-0 uppercase tracking-[0.15em]" style={{ fontSize: "10px", fontWeight: 700, opacity: 0.7 }}>
                              Carte bancaire
                            </p>
                            <p className="m-0" style={{ fontSize: "16px", fontWeight: 700 }}>
                              Paiement securise
                            </p>
                          </div>
                        </div>
                        <Shield size={32} className="text-white/30" />
                      </div>

                      <div>
                        <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px" }}>Nom sur la carte</label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={e => setCardName(e.target.value.toUpperCase())}
                          placeholder="NOM PRENOM"
                          className="w-full border border-black/10 px-4 py-3 outline-none focus:border-[#B86B5A] transition-colors"
                          style={{ fontSize: "14px" }}
                        />
                      </div>

                      <div>
                        <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px" }}>Numero de carte</label>
                        <div className="relative">
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={e => {
                              const val = e.target.value.replace(/\s/g, "");
                              const formatted = val.match(/.{1,4}/g)?.join(" ") || val;
                              setCardNumber(formatted);
                            }}
                            placeholder="0000 0000 0000 0000"
                            maxLength={19}
                            className="w-full border border-black/10 px-4 py-3 pr-16 outline-none focus:border-[#B86B5A] transition-colors"
                            style={{ fontSize: "14px", letterSpacing: "0.1em" }}
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            {selectedMethod === "visa" ? <VisaLogo size={45} /> : <MastercardLogo size={45} />}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px" }}>Date d&rsquo;expiration</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={e => {
                              let val = e.target.value.replace(/\D/g, "");
                              if (val.length >= 2) val = val.slice(0, 2) + "/" + val.slice(2, 4);
                              setCardExpiry(val);
                            }}
                            placeholder="MM/AA"
                            maxLength={5}
                            className="w-full border border-black/10 px-4 py-3 outline-none focus:border-[#B86B5A] transition-colors"
                            style={{ fontSize: "14px" }}
                          />
                        </div>
                        <div>
                          <label className="text-[#6B6355] uppercase tracking-[0.1em] block mb-1.5" style={{ fontSize: "10px" }}>CVC</label>
                          <input
                            type="text"
                            value={cardCvc}
                            onChange={e => setCardCvc(e.target.value.replace(/\D/g, ""))}
                            placeholder="123"
                            maxLength={3}
                            className="w-full border border-black/10 px-4 py-3 outline-none focus:border-[#B86B5A] transition-colors"
                            style={{ fontSize: "14px" }}
                          />
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-green-500/5 to-emerald-500/5 border-l-4 border-green-600 p-4">
                        <div className="flex items-start gap-3">
                          <Lock size={16} className="text-green-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "11px", fontWeight: 700 }}>
                              Paiement 100% securise
                            </p>
                            <p className="text-[#6B6355] m-0" style={{ fontSize: "10px", lineHeight: 1.6 }}>
                              Vos informations bancaires sont cryptees avec le protocole SSL 256-bit.
                              Aucune donnee n&rsquo;est stockee sur nos serveurs.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setStep("confirm")}
                    className="w-full mt-6 bg-[#B86B5A] text-white py-3.5 uppercase tracking-[0.12em] hover:bg-[#9A5548] transition-colors flex items-center justify-center gap-2"
                    style={{ fontSize: "12px", fontWeight: 700 }}
                  >
                    Verifier et payer <ArrowRight size={14} />
                  </button>
                </motion.div>
              )}

              {/* STEP 3: Confirm */}
              {step === "confirm" && (
                <motion.div key="confirm" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
                  <button onClick={() => setStep("details")} className="flex items-center gap-1 text-[#6B6355] hover:text-[#B86B5A] mb-4" style={{ fontSize: "12px" }}>
                    <ChevronLeft size={14} /> Retour
                  </button>

                  <h2 className="m-0 mb-6 text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px" }}>
                    Confirmer votre commande
                  </h2>

                  {/* Order summary card */}
                  <div className="border border-black/8 p-5 mb-6">
                    <div className="flex gap-4 mb-4">
                      {productImage && (
                        <div className="w-20 h-20 bg-[#F5F0EB] shrink-0 overflow-hidden">
                          <ImageWithFallback src={productImage} alt={productName} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div>
                        <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "9px" }}>{productBrand}</span>
                        <p className="text-[#1A1A1A] m-0 mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>{productName}</p>
                        <p className="text-[#6B6355] m-0" style={{ fontSize: "12px" }}>Quantite : {qty}</p>
                      </div>
                    </div>
                    <div className="border-t border-black/5 pt-3 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>Sous-total</span>
                        <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>Livraison</span>
                        <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{shipping === 0 ? "Gratuite" : formatFCFA(shipping)}</span>
                      </div>
                      {fees > 0 && (
                        <div className="flex justify-between">
                          <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>Frais de transaction</span>
                          <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(fees)}</span>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-black/5 pt-2 mt-2">
                        <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Total</span>
                        <span className="text-[#1A1A1A]" style={{ fontSize: "18px", fontWeight: 700 }}>{formatFCFA(total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment method badge */}
                  <div className="flex items-center gap-3 bg-[#F5F0EB] p-4 mb-6">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: paymentMethods.find(m => m.id === selectedMethod)?.color + "15", color: paymentMethods.find(m => m.id === selectedMethod)?.color }}>
                      {paymentMethods.find(m => m.id === selectedMethod)?.icon}
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] block" style={{ fontSize: "13px", fontWeight: 700 }}>{paymentMethods.find(m => m.id === selectedMethod)?.name}</span>
                      <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>Mode de paiement selectionne</span>
                    </div>
                  </div>

                  {paymentError && (
                    <div className="mb-4 flex items-start gap-2 border border-[#DC2626]/30 bg-[#DC2626]/5 p-3" role="alert">
                      <AlertCircle size={16} className="text-[#DC2626] shrink-0 mt-0.5" />
                      <div>
                        <p className="m-0 text-[#DC2626]" style={{ fontSize: "12px", fontWeight: 700 }}>Paiement refuse</p>
                        <p className="m-0 text-[#6B6355]" style={{ fontSize: "11px" }}>{paymentError}</p>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handlePay}
                    disabled={isProcessing}
                    className="w-full bg-[#1A1A1A] text-white py-4 uppercase tracking-[0.12em] hover:bg-black transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                    style={{ fontSize: "13px", fontWeight: 700 }}
                  >
                    {isProcessing ? (
                      <>
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                        Traitement en cours...
                      </>
                    ) : (
                      <>
                        <Lock size={14} /> Payer {formatFCFA(total)}
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-4 mt-4">
                    <div className="flex items-center gap-1.5 text-[#6B6355]">
                      <Shield size={12} className="text-[#10B981]" />
                      <span style={{ fontSize: "10px" }}>Paiement securise</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#6B6355]">
                      <Lock size={12} className="text-[#10B981]" />
                      <span style={{ fontSize: "10px" }}>SSL 256-bit</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Summary sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-[#F5F0EB] p-5 lg:p-6">
              <h3 className="m-0 mb-4 text-[#1A1A1A] uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
                Votre commande
              </h3>

              {productImage && (
                <div className="mb-4 overflow-hidden bg-white" style={{ aspectRatio: "4/3" }}>
                  <ImageWithFallback src={productImage} alt={productName} className="w-full h-full object-cover" />
                </div>
              )}

              <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-0.5" style={{ fontSize: "9px" }}>{productBrand}</span>
              <p className="text-[#1A1A1A] m-0 mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}>{productName}</p>
              <p className="text-[#6B6355] m-0 mb-4" style={{ fontSize: "12px" }}>Quantite : {qty}</p>

              <div className="border-t border-black/8 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>Sous-total</span>
                  <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>Livraison</span>
                  <span className={shipping === 0 ? "text-[#10B981]" : "text-[#1A1A1A]"} style={{ fontSize: "12px", fontWeight: 700 }}>
                    {shipping === 0 ? "Gratuite" : formatFCFA(shipping)}
                  </span>
                </div>
                {fees > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#6B6355]" style={{ fontSize: "12px" }}>Frais ({(feesRate * 100).toFixed(1)}%)</span>
                    <span className="text-[#1A1A1A]" style={{ fontSize: "12px", fontWeight: 700 }}>{formatFCFA(fees)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-black/8 pt-3 mt-3">
                  <span className="text-[#1A1A1A]" style={{ fontSize: "14px", fontWeight: 700 }}>Total</span>
                  <span className="text-[#1A1A1A]" style={{ fontSize: "20px", fontWeight: 700 }}>{formatFCFA(total)}</span>
                </div>
              </div>

              {/* Guarantees */}
              <div className="mt-5 pt-4 border-t border-black/8 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Shield size={13} className="text-[#B86B5A]" />
                  <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>Paiement 100% securise</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={13} className="text-[#B86B5A]" />
                  <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>Livraison gratuite des 50 000 FCFA</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw size={13} className="text-[#B86B5A]" />
                  <span className="text-[#6B6355]" style={{ fontSize: "11px" }}>Retour gratuit sous 14 jours</span>
                </div>
              </div>

              {/* Accepted methods */}
              <div className="mt-5 pt-4 border-t border-black/8">
                <span className="text-[#6B6355] uppercase tracking-[0.1em] block mb-2" style={{ fontSize: "9px" }}>Moyens de paiement acceptes</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {paymentMethods.map(m => (
                    <span key={m.id} className="px-2 py-1 bg-white border border-black/5 text-[#6B6355]" style={{ fontSize: "9px", fontWeight: 700 }}>{m.name}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}