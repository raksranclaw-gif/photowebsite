/**
 * DESIGN: Dark Editorial / High-Fashion Magazine
 * - Full-bleed hero with generated image
 * - Asymmetric featured gallery section
 * - Services overview with gold accents
 * - Fade-up scroll animations
 */
import { Link } from "wouter";
import { ArrowRight, ChevronDown, Star, Camera, Aperture, Cpu } from "lucide-react";
import { photos } from "@/lib/photos";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useRef, useState } from "react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555943014/gcW8sW2T5xd9fxzma2DySX/hero-main-NMVfr7vmbGEyPVKXpwSLTk.webp";
const AI_HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555943014/gcW8sW2T5xd9fxzma2DySX/ai-projects-hero-4FAiGbwDAPiR8je3zYsF8E.webp";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function FadeSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const featuredPhotos = photos.filter((p) => p.featured).slice(0, 3);

const services = [
  {
    icon: Camera,
    title: "Portrait Sessions",
    desc: "Individual, couple, and family portraits with cinematic lighting and editorial styling.",
    num: "01",
  },
  {
    icon: Star,
    title: "Events & Weddings",
    desc: "Full-day coverage of your most important moments, delivered with care and artistry.",
    num: "02",
  },
  {
    icon: Aperture,
    title: "Landscape & Travel",
    desc: "Fine-art landscape photography for prints, licensing, and editorial publication.",
    num: "03",
  },
  {
    icon: Cpu,
    title: "AI-Enhanced Editing",
    desc: "Cutting-edge AI tools applied to post-processing for extraordinary results.",
    num: "04",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden grain-overlay">
        <img
          src={HERO_IMG}
          alt="Photography studio hero"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />

        <div className="relative container pb-20 md:pb-28 z-10">
          <div className="max-w-2xl">
            <p
              className="text-xs tracking-[0.3em] text-gold uppercase mb-6 font-mono-accent opacity-0 animate-fade-up animate-delay-100"
              style={{ animationFillMode: "forwards" }}
            >
              Professional Photography
            </p>
            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] text-foreground mb-6 opacity-0 animate-fade-up animate-delay-200"
              style={{ fontFamily: "var(--font-display)", animationFillMode: "forwards" }}
            >
              Sand.
              <br />
              <em className="text-gold not-italic">Light.</em>
              <br />
              Magic.
            </h1>
            <p
              className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed mb-10 opacity-0 animate-fade-up animate-delay-300"
              style={{ animationFillMode: "forwards" }}
            >
              Fine-art photography that captures timeless moments with elegance and authenticity.
            </p>
            <div
              className="flex flex-wrap gap-4 opacity-0 animate-fade-up animate-delay-400"
              style={{ animationFillMode: "forwards" }}
            >
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-background font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors duration-200"
                style={{ color: "oklch(0.085 0.005 60)" }}
              >
                View Portfolio <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/appointment"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-foreground/30 text-foreground font-medium text-sm tracking-wide rounded-sm hover:border-gold hover:text-gold transition-colors duration-200"
              >
                Book a Session
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground/60 z-10">
          <span className="text-xs tracking-widest font-mono-accent uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* ── Featured Work ── */}
      <section className="py-20 md:py-28 container">
        <FadeSection>
          <div className="flex items-end justify-between mb-12 md:mb-16">
            <div>
              <p className="text-xs tracking-[0.3em] text-gold uppercase mb-3 font-mono-accent">Selected Work</p>
              <h2
                className="text-4xl md:text-5xl font-display font-bold text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Featured
                <br />
                <em className="not-italic text-muted-foreground font-normal">Portfolio</em>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="hidden sm:inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors group"
            >
              View all
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeSection>

        {/* Asymmetric featured grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          {featuredPhotos[0] && (
            <FadeSection className="md:col-span-7 md:row-span-2" delay={0}>
              <Link href="/gallery" className="block img-hover rounded-sm overflow-hidden aspect-[4/3] md:aspect-auto md:h-[520px] relative group">
                <img
                  src={featuredPhotos[0].src}
                  alt={featuredPhotos[0].alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                  <p className="text-xs tracking-widest text-gold uppercase font-mono-accent">{featuredPhotos[0].category}</p>
                  <p className="text-lg font-display text-white mt-1" style={{ fontFamily: "var(--font-display)" }}>{featuredPhotos[0].title}</p>
                </div>
              </Link>
            </FadeSection>
          )}
          {featuredPhotos[1] && (
            <FadeSection className="md:col-span-5" delay={100}>
              <Link href="/gallery" className="block img-hover rounded-sm overflow-hidden aspect-[4/3] md:h-[250px] relative group">
                <img
                  src={featuredPhotos[1].src}
                  alt={featuredPhotos[1].alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                  <p className="text-xs tracking-widest text-gold uppercase font-mono-accent">{featuredPhotos[1].category}</p>
                  <p className="text-base font-display text-white mt-0.5" style={{ fontFamily: "var(--font-display)" }}>{featuredPhotos[1].title}</p>
                </div>
              </Link>
            </FadeSection>
          )}
          {featuredPhotos[2] && (
            <FadeSection className="md:col-span-5" delay={200}>
              <Link href="/gallery" className="block img-hover rounded-sm overflow-hidden aspect-[4/3] md:h-[250px] relative group">
                <img
                  src={featuredPhotos[2].src}
                  alt={featuredPhotos[2].alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                  <p className="text-xs tracking-widest text-gold uppercase font-mono-accent">{featuredPhotos[2].category}</p>
                  <p className="text-base font-display text-white mt-0.5" style={{ fontFamily: "var(--font-display)" }}>{featuredPhotos[2].title}</p>
                </div>
              </Link>
            </FadeSection>
          )}
        </div>

        <FadeSection className="mt-8 sm:hidden" delay={300}>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors group"
          >
            View all work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeSection>
      </section>

      {/* ── Gold divider ── */}
      <div className="container">
        <div className="gold-divider" />
      </div>

      {/* ── Services ── */}
      <section className="py-20 md:py-28 container">
        <FadeSection>
          <div className="mb-12 md:mb-16">
            <p className="text-xs tracking-[0.3em] text-gold uppercase mb-3 font-mono-accent">What I Offer</p>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Services
            </h2>
          </div>
        </FadeSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((svc, i) => (
            <FadeSection key={svc.num} delay={i * 100}>
              <div className="group p-6 border border-border/50 rounded-sm hover:border-gold/40 transition-colors duration-300 h-full flex flex-col">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                    <svc.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-xs font-mono-accent text-muted-foreground/40 tracking-widest">{svc.num}</span>
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2 font-display" style={{ fontFamily: "var(--font-display)" }}>
                  {svc.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{svc.desc}</p>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* ── AI Projects CTA ── */}
      <section className="relative overflow-hidden">
        <img
          src={AI_HERO_IMG}
          alt="AI photography projects"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative container py-20 md:py-28 z-10">
          <FadeSection>
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.3em] text-gold uppercase mb-4 font-mono-accent">Innovation</p>
              <h2
                className="text-4xl md:text-5xl font-display font-bold text-foreground mb-5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Photography Meets
                <br />
                <em className="not-italic text-gold">Artificial Intelligence</em>
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-8">
                Explore my experiments at the intersection of computational photography and machine learning — from AI-powered editing pipelines to generative art projects.
              </p>
              <Link
                href="/ai-projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-background font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors duration-200"
                style={{ color: "oklch(0.085 0.005 60)" }}
              >
                Explore AI Projects <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 md:py-28 container">
        <FadeSection>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs tracking-[0.3em] text-gold uppercase mb-4 font-mono-accent">Ready to Create?</p>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-foreground mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Let's Make Something
              <br />
              <em className="not-italic text-gold">Extraordinary</em>
            </h2>
            <p className="text-base text-muted-foreground mb-10 leading-relaxed">
              Whether it's a portrait session, a wedding, or a creative project — I'd love to work with you.
            </p>
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-background font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors duration-200"
              style={{ color: "oklch(0.085 0.005 60)" }}
            >
              Book Your Session <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeSection>
      </section>

      <Footer />
    </div>
  );
}
