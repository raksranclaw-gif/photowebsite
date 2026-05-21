/**
 * DESIGN: Dark Editorial — payment page with method selection
 * Venmo, PayPal, and Stripe placeholders — ready for real integration
 * To activate a payment method, replace the placeholder handler with the real SDK
 */
import { useState } from "react";
import { CreditCard, DollarSign, CheckCircle, Lock, Info, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── PAYMENT METHOD CONFIGURATION ────────────────────────────────────────────
// To activate a payment method:
// 1. Venmo: Replace the venmo handle below with your @username
// 2. PayPal: Replace the paypal email/link below with your PayPal.me link
// 3. Stripe: Upgrade to web-db-user and add your Stripe publishable key as a secret
// ─────────────────────────────────────────────────────────────────────────────
const VENMO_HANDLE = "@MagicSandPhoto";      // ← Replace with your Venmo handle
const PAYPAL_LINK = "https://paypal.me/MagicSandPhoto";  // ← Replace with your PayPal.me link
const STRIPE_ENABLED = false;                  // ← Set to true after Stripe setup

const packages = [
  { id: "portrait", label: "Portrait Session", price: 250, description: "1–2 hour portrait session, 20 edited photos" },
  { id: "couple", label: "Couple / Engagement", price: 350, description: "1.5–2 hour session, 30 edited photos" },
  { id: "family", label: "Family Session", price: 300, description: "1–2 hour session, 25 edited photos" },
  { id: "commercial", label: "Commercial / Brand", price: 800, description: "Half-day shoot, full commercial license" },
  { id: "custom", label: "Custom Amount", price: 0, description: "Enter your own amount for deposits or custom quotes" },
];

type PayMethod = "venmo" | "paypal" | "stripe";

export default function Payment() {
  const [selectedPackage, setSelectedPackage] = useState(packages[0].id);
  const [customAmount, setCustomAmount] = useState("");
  const [payMethod, setPayMethod] = useState<PayMethod>("paypal");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [paid, setPaid] = useState(false);

  const pkg = packages.find((p) => p.id === selectedPackage)!;
  const amount = selectedPackage === "custom"
    ? parseFloat(customAmount) || 0
    : pkg.price;

  const handlePay = () => {
    if (!name || !email) {
      toast.error("Please enter your name and email.");
      return;
    }
    if (amount <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }

    if (payMethod === "venmo") {
      const venmoUrl = `https://venmo.com/${VENMO_HANDLE.replace("@", "")}?txn=pay&amount=${amount}&note=${encodeURIComponent(note || pkg.label)}`;
      window.open(venmoUrl, "_blank");
      toast.success("Opening Venmo — complete payment there.");
    } else if (payMethod === "paypal") {
      const paypalUrl = `${PAYPAL_LINK}/${amount}USD`;
      window.open(paypalUrl, "_blank");
      toast.success("Opening PayPal — complete payment there.");
    } else if (payMethod === "stripe") {
      if (!STRIPE_ENABLED) {
        toast.info("Stripe integration coming soon. Please use Venmo or PayPal for now.");
        return;
      }
      // Stripe integration placeholder — add your Stripe checkout logic here
      toast.info("Stripe checkout would launch here.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      {/* Header */}
      <section className="pt-28 md:pt-36 pb-10 container">
        <p className="text-xs tracking-[0.3em] text-gold uppercase mb-3 font-mono-accent">Secure Payment</p>
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Payment
          <br />
          <em className="not-italic text-gold">Portal</em>
        </h1>
        <p className="text-muted-foreground max-w-md leading-relaxed">
          Pay a deposit or balance for your session. Choose your preferred payment method below.
        </p>
        <div className="gold-divider mt-8" />
      </section>

      <div className="container pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl">

          {/* Left: Form */}
          <div className="lg:col-span-3 space-y-8">

            {/* Step 1: Select Package */}
            <div>
              <h2 className="text-sm font-mono-accent tracking-widest text-muted-foreground uppercase mb-4">
                01 — Select Package
              </h2>
              <div className="space-y-2">
                {packages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPackage(p.id)}
                    className={`w-full p-4 border rounded-sm text-left transition-all duration-200 flex items-center justify-between ${
                      selectedPackage === p.id
                        ? "border-gold bg-gold/5"
                        : "border-border/60 hover:border-gold/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                        selectedPackage === p.id ? "border-gold" : "border-muted-foreground/40"
                      }`}>
                        {selectedPackage === p.id && <div className="w-2 h-2 rounded-full bg-gold" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{p.label}</p>
                        <p className="text-xs text-muted-foreground">{p.description}</p>
                      </div>
                    </div>
                    {p.id !== "custom" && (
                      <span className="text-sm font-semibold text-gold ml-4 flex-shrink-0">${p.price}</span>
                    )}
                  </button>
                ))}
              </div>
              {selectedPackage === "custom" && (
                <div className="mt-3">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase block mb-2">
                    Custom Amount (USD)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="number"
                      min="1"
                      step="0.01"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-9 pr-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Contact Info */}
            <div>
              <h2 className="text-sm font-mono-accent tracking-widest text-muted-foreground uppercase mb-4">
                02 — Your Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase">
                    Payment Note (optional)
                  </label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. Deposit for wedding on June 15"
                    className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div>
              <h2 className="text-sm font-mono-accent tracking-widest text-muted-foreground uppercase mb-4">
                03 — Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Venmo */}
                <button
                  type="button"
                  onClick={() => setPayMethod("venmo")}
                  className={`p-4 border rounded-sm flex flex-col items-center gap-2 transition-all duration-200 ${
                    payMethod === "venmo" ? "border-gold bg-gold/5" : "border-border/60 hover:border-gold/30"
                  }`}
                >
                  <div className="w-10 h-10 rounded-sm bg-[#008CFF]/10 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#008CFF]">
                      <path d="M19.5 2c.6 1 .9 2.1.9 3.4 0 4.2-3.6 9.7-6.5 13.5H7.7L5 2.6l5.6-.5 1.4 11.1c1.3-2.2 2.9-5.6 2.9-7.9 0-1.3-.2-2.1-.6-2.8L19.5 2z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-foreground">Venmo</span>
                  <span className="text-xs text-muted-foreground font-mono-accent">{VENMO_HANDLE}</span>
                </button>

                {/* PayPal */}
                <button
                  type="button"
                  onClick={() => setPayMethod("paypal")}
                  className={`p-4 border rounded-sm flex flex-col items-center gap-2 transition-all duration-200 ${
                    payMethod === "paypal" ? "border-gold bg-gold/5" : "border-border/60 hover:border-gold/30"
                  }`}
                >
                  <div className="w-10 h-10 rounded-sm bg-[#003087]/10 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-6 h-6">
                      <path fill="#003087" d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.59 3.025-2.566 6.082-8.558 6.082H9.828c-.524 0-.968.382-1.05.9l-1.12 7.106-.32 2.03a.641.641 0 0 0 .633.74h4.606c.524 0 .968-.382 1.05-.9l.44-2.785c.082-.518.526-.9 1.05-.9h.664c4.298 0 7.664-1.747 8.647-6.797.41-2.103.198-3.857-.826-5.19z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-foreground">PayPal</span>
                  <span className="text-xs text-muted-foreground font-mono-accent">PayPal.me</span>
                </button>

                {/* Stripe */}
                <button
                  type="button"
                  onClick={() => setPayMethod("stripe")}
                  className={`p-4 border rounded-sm flex flex-col items-center gap-2 transition-all duration-200 relative ${
                    payMethod === "stripe" ? "border-gold bg-gold/5" : "border-border/60 hover:border-gold/30"
                  }`}
                >
                  <div className="w-10 h-10 rounded-sm bg-[#635BFF]/10 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#635BFF]">
                      <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-foreground">Stripe</span>
                  <span className="text-xs text-muted-foreground font-mono-accent">
                    {STRIPE_ENABLED ? "Credit Card" : "Coming Soon"}
                  </span>
                  {!STRIPE_ENABLED && (
                    <span className="absolute top-2 right-2 text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded-sm font-mono-accent">
                      Soon
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Pay button */}
            <button
              type="button"
              onClick={handlePay}
              disabled={amount <= 0 || !name || !email}
              className="w-full py-4 bg-gold font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{ color: "oklch(0.085 0.005 60)" }}
            >
              <Lock className="w-4 h-4" />
              Pay ${amount > 0 ? amount.toFixed(2) : "0.00"} via {payMethod.charAt(0).toUpperCase() + payMethod.slice(1)}
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-xs text-muted-foreground flex items-start gap-2">
              <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-gold" />
              Clicking Pay will redirect you to the selected payment platform to complete your transaction securely.
            </p>
          </div>

          {/* Right: Order summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 p-6 border border-border/50 rounded-sm bg-card space-y-5">
              <h3 className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase">Order Summary</h3>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Package</span>
                  <span className="text-foreground font-medium">{pkg.label}</span>
                </div>
                {selectedPackage !== "custom" && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Includes</span>
                    <span className="text-foreground text-right max-w-[160px]">{pkg.description}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Payment via</span>
                  <span className="text-foreground capitalize">{payMethod}</span>
                </div>
              </div>

              <div className="gold-divider" />

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="text-2xl font-display font-bold text-gold" style={{ fontFamily: "var(--font-display)" }}>
                  ${amount > 0 ? amount.toFixed(2) : "—"}
                </span>
              </div>

              <div className="p-3 bg-gold/5 border border-gold/20 rounded-sm">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong className="text-gold">Note:</strong> A 50% deposit is required to secure your booking date. The remaining balance is due 48 hours before your session.
                </p>
              </div>

              {/* Trust badges */}
              <div className="space-y-2 pt-2">
                {[
                  { icon: Lock, text: "Secure payment processing" },
                  { icon: CheckCircle, text: "Booking confirmation via email" },
                  { icon: CreditCard, text: "Multiple payment methods accepted" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <item.icon className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
