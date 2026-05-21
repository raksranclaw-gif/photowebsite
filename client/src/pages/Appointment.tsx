/**
 * DESIGN: Dark Editorial — appointment booking form with gold accents
 * Form collects session type, date, time, and contact info
 */
import { useState } from "react";
import { Calendar, Clock, User, Mail, Phone, MessageSquare, CheckCircle, Camera } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sessionTypes = [
  { value: "portrait", label: "Portrait Session", duration: "1–2 hrs", price: "From $250" },
  { value: "couple", label: "Couple / Engagement", duration: "1.5–2 hrs", price: "From $350" },
  { value: "wedding", label: "Wedding Coverage", duration: "Full day", price: "From $2,500" },
  { value: "family", label: "Family Session", duration: "1–2 hrs", price: "From $300" },
  { value: "commercial", label: "Commercial / Brand", duration: "Half day", price: "From $800" },
  { value: "landscape", label: "Fine Art / Landscape", duration: "Varies", price: "Custom" },
];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM",
  "3:00 PM", "4:00 PM", "5:00 PM",
];

export default function Appointment() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState({
    sessionType: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    message: "",
    location: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.sessionType || !form.date || !form.time) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
    toast.success("Booking request sent! I'll confirm within 24 hours.");
  };

  const selectedSession = sessionTypes.find((s) => s.value === form.sessionType);

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <div className="flex-1 flex items-center justify-center container py-20">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-gold" />
            </div>
            <h2
              className="text-3xl font-display font-bold text-foreground mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Booking Requested!
            </h2>
            <p className="text-muted-foreground mb-2">
              Thank you, <strong className="text-foreground">{form.name}</strong>. Your request for a{" "}
              <strong className="text-gold">{selectedSession?.label}</strong> on{" "}
              <strong className="text-foreground">{form.date}</strong> at{" "}
              <strong className="text-foreground">{form.time}</strong> has been received.
            </p>
            <p className="text-muted-foreground text-sm mb-8">
              I'll reach out to <strong className="text-foreground">{form.email}</strong> within 24 hours to confirm.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm({ sessionType: "", date: "", time: "", name: "", email: "", phone: "", message: "", location: "" }); setStep(1); }}
              className="px-6 py-3 border border-gold/50 text-gold hover:bg-gold hover:text-background transition-colors duration-200 rounded-sm text-sm font-medium"
            >
              Book Another Session
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      {/* Header */}
      <section className="pt-28 md:pt-36 pb-10 container">
        <p className="text-xs tracking-[0.3em] text-gold uppercase mb-3 font-mono-accent">Schedule</p>
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Book a
          <br />
          <em className="not-italic text-gold">Session</em>
        </h1>
        <p className="text-muted-foreground max-w-md leading-relaxed">
          Fill out the form below and I'll confirm your booking within 24 hours. All Magic Sand sessions include a pre-shoot consultation and personalized creative direction.
        </p>
        <div className="gold-divider mt-8" />
      </section>

      {/* Step indicator */}
      <div className="container pb-8">
        <div className="flex items-center gap-3 max-w-sm">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono-accent font-bold transition-all duration-300 ${
                  step >= s ? "bg-gold text-background" : "border border-border text-muted-foreground"
                }`}
                style={step >= s ? { color: "oklch(0.085 0.005 60)" } : {}}
              >
                {s}
              </div>
              {s < 3 && (
                <div className={`h-px w-12 transition-all duration-300 ${step > s ? "bg-gold" : "bg-border"}`} />
              )}
            </div>
          ))}
          <span className="text-xs text-muted-foreground font-mono-accent ml-2">
            {step === 1 ? "Session Type" : step === 2 ? "Date & Time" : "Your Details"}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="container pb-20 md:pb-28">
        <div className="max-w-3xl">

          {/* Step 1: Session Type */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-display font-semibold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                Choose your session type
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sessionTypes.map((session) => (
                  <button
                    key={session.value}
                    type="button"
                    onClick={() => update("sessionType", session.value)}
                    className={`p-5 border rounded-sm text-left transition-all duration-200 group ${
                      form.sessionType === session.value
                        ? "border-gold bg-gold/5"
                        : "border-border/60 hover:border-gold/40"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                        form.sessionType === session.value ? "border-gold" : "border-muted-foreground/40"
                      }`}>
                        {form.sessionType === session.value && (
                          <div className="w-2 h-2 rounded-full bg-gold" />
                        )}
                      </div>
                      <span className="text-xs font-mono-accent text-gold">{session.price}</span>
                    </div>
                    <p className="font-medium text-foreground text-sm mb-1">{session.label}</p>
                    <p className="text-xs text-muted-foreground font-mono-accent">{session.duration}</p>
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!form.sessionType}
                onClick={() => setStep(2)}
                className="px-7 py-3 bg-gold font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ color: "oklch(0.085 0.005 60)" }}
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-display font-semibold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                Pick a date &amp; time
              </h2>

              {/* Selected session summary */}
              {selectedSession && (
                <div className="flex items-center gap-3 p-4 border border-gold/20 rounded-sm bg-gold/5">
                  <Camera className="w-4 h-4 text-gold flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{selectedSession.label}</p>
                    <p className="text-xs text-muted-foreground">{selectedSession.duration} · {selectedSession.price}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" /> Preferred Date *
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => update("date", e.target.value)}
                    className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm focus:outline-none focus:border-gold transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" /> Preferred Time *
                  </label>
                  <select
                    value={form.time}
                    onChange={(e) => update("time", e.target.value)}
                    className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm focus:outline-none focus:border-gold transition-colors"
                    required
                  >
                    <option value="">Select a time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase">
                  Location / Venue (optional)
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="e.g. Studio, outdoor park, your home..."
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-200 rounded-sm text-sm font-medium"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!form.date || !form.time}
                  onClick={() => setStep(3)}
                  className="px-7 py-3 bg-gold font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ color: "oklch(0.085 0.005 60)" }}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Contact Info */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-display font-semibold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                Your contact details
              </h2>

              {/* Booking summary */}
              <div className="p-4 border border-border/50 rounded-sm bg-card space-y-2">
                <p className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase mb-3">Booking Summary</p>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Session</span>
                  <span className="text-foreground font-medium">{selectedSession?.label}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date</span>
                  <span className="text-foreground font-medium">{form.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Time</span>
                  <span className="text-foreground font-medium">{form.time}</span>
                </div>
                {form.location && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Location</span>
                    <span className="text-foreground font-medium">{form.location}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm border-t border-border/50 pt-2 mt-2">
                  <span className="text-muted-foreground">Starting from</span>
                  <span className="text-gold font-semibold">{selectedSession?.price}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase flex items-center gap-2">
                    <User className="w-3.5 h-3.5" /> Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5" /> Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" /> Phone (optional)
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5" /> Additional Notes
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell me about your vision, any special requests, or questions..."
                  rows={4}
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-200 rounded-sm text-sm font-medium"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gold font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors duration-200"
                  style={{ color: "oklch(0.085 0.005 60)" }}
                >
                  Send Booking Request
                </button>
              </div>
            </div>
          )}
        </div>
      </form>

      <Footer />
    </div>
  );
}
