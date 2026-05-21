/**
 * DESIGN: Dark Editorial — AI projects showcase with tech-forward aesthetic
 * Cyan/gold dual accent for the AI section to differentiate from main portfolio
 */
import { ExternalLink, Github, Cpu, Sparkles, Eye, Layers, Zap, Brain } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useRef, useState } from "react";

const AI_HERO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555943014/gcW8sW2T5xd9fxzma2DySX/ai-projects-hero-4FAiGbwDAPiR8fe3zYsF8E.webp";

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

const projects = [
  {
    id: 1,
    icon: Eye,
    tag: "Computer Vision",
    title: "AI Portrait Enhancer",
    description:
      "A deep-learning pipeline that automatically enhances portrait photos — adjusting skin tones, sharpening eyes, and applying cinematic color grading using a custom-trained neural network.",
    tech: ["PyTorch", "OpenCV", "ONNX", "React"],
    status: "Live",
    featured: true,
    color: "from-amber-900/30 to-transparent",
    borderColor: "border-amber-700/30 hover:border-gold/50",
  },
  {
    id: 2,
    icon: Sparkles,
    tag: "Generative AI",
    title: "Style Transfer Studio",
    description:
      "Apply the visual style of famous photographers and art movements to any photo using neural style transfer. Supports real-time preview and batch processing.",
    tech: ["TensorFlow", "FastAPI", "Stable Diffusion", "Python"],
    status: "In Progress",
    featured: true,
    color: "from-cyan-900/20 to-transparent",
    borderColor: "border-cyan-800/30 hover:border-cyan-500/50",
  },
  {
    id: 3,
    icon: Layers,
    tag: "Segmentation",
    title: "Background Removal Engine",
    description:
      "Production-grade background removal tool using SAM (Segment Anything Model) with edge refinement for hair and fine details. Processes 4K images in under 2 seconds.",
    tech: ["Meta SAM", "Python", "PIL", "AWS Lambda"],
    status: "Live",
    featured: false,
    color: "from-purple-900/20 to-transparent",
    borderColor: "border-purple-800/30 hover:border-purple-500/50",
  },
  {
    id: 4,
    icon: Zap,
    tag: "Upscaling",
    title: "4K Photo Upscaler",
    description:
      "Super-resolution model that upscales low-resolution photos to 4K with remarkable detail recovery. Trained on a custom dataset of professional photography.",
    tech: ["Real-ESRGAN", "CUDA", "Docker", "Node.js"],
    status: "Beta",
    featured: false,
    color: "from-green-900/20 to-transparent",
    borderColor: "border-green-800/30 hover:border-green-500/50",
  },
  {
    id: 5,
    icon: Brain,
    tag: "LLM + Vision",
    title: "Photo Caption Generator",
    description:
      "Multimodal AI that analyzes photos and generates professional captions, alt text, and social media copy tailored to different platforms and tones.",
    tech: ["GPT-4 Vision", "LangChain", "Next.js", "Vercel"],
    status: "Live",
    featured: false,
    color: "from-rose-900/20 to-transparent",
    borderColor: "border-rose-800/30 hover:border-rose-500/50",
  },
  {
    id: 6,
    icon: Cpu,
    tag: "Automation",
    title: "Smart Culling Assistant",
    description:
      "AI-powered photo culling tool that scores thousands of images by sharpness, exposure, composition, and emotion — reducing post-shoot selection time by 80%.",
    tech: ["CLIP", "FastAPI", "Electron", "SQLite"],
    status: "In Progress",
    featured: false,
    color: "from-orange-900/20 to-transparent",
    borderColor: "border-orange-800/30 hover:border-orange-500/50",
  },
];

const statusColors: Record<string, string> = {
  Live: "text-green-400 bg-green-400/10 border-green-400/30",
  "In Progress": "text-amber-400 bg-amber-400/10 border-amber-400/30",
  Beta: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
};

export default function AiProjects() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/30 via-background to-background" />
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(oklch(0.72 0.12 75) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.12 75) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative container z-10">
          <FadeSection>
            <p className="text-xs tracking-[0.3em] text-gold uppercase mb-4 font-mono-accent">Innovation Lab</p>
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-6 max-w-2xl leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              AI &amp;
              <br />
              <em className="not-italic text-gold">Photography</em>
              <br />
              Projects
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Exploring the frontier where machine learning meets visual art. These are my experiments, tools, and open-source contributions at the intersection of AI and photography.
            </p>
          </FadeSection>

          {/* Stats */}
          <FadeSection delay={200}>
            <div className="flex flex-wrap gap-8 mt-12">
              {[
                { value: "6+", label: "Active Projects" },
                { value: "3", label: "Live Tools" },
                { value: "10K+", label: "Photos Processed" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-3xl font-display font-bold text-gold" style={{ fontFamily: "var(--font-display)" }}>
                    {stat.value}
                  </span>
                  <span className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      <div className="container">
        <div className="gold-divider" />
      </div>

      {/* Featured projects */}
      <section className="container py-16 md:py-20">
        <FadeSection>
          <p className="text-xs tracking-[0.3em] text-gold uppercase mb-8 font-mono-accent">Featured</p>
        </FadeSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {projects.filter((p) => p.featured).map((project, i) => (
            <FadeSection key={project.id} delay={i * 100}>
              <div
                className={`group relative p-7 md:p-8 border rounded-sm bg-gradient-to-br ${project.color} ${project.borderColor} transition-all duration-300 h-full flex flex-col`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center">
                      <project.icon className="w-5 h-5 text-gold" />
                    </div>
                    <span className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase">
                      {project.tag}
                    </span>
                  </div>
                  <span className={`text-xs font-mono-accent tracking-wide px-2.5 py-1 rounded-sm border ${statusColors[project.status]}`}>
                    {project.status}
                  </span>
                </div>
                <h3
                  className="text-2xl font-display font-bold text-foreground mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs font-mono-accent px-2.5 py-1 bg-border/30 text-muted-foreground rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <button className="inline-flex items-center gap-1.5 text-sm text-gold hover:text-gold-light transition-colors font-medium">
                    <ExternalLink className="w-3.5 h-3.5" /> View Project
                  </button>
                  <button className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Github className="w-3.5 h-3.5" /> Source
                  </button>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>

        {/* Other projects grid */}
        <FadeSection>
          <p className="text-xs tracking-[0.3em] text-gold uppercase mb-6 font-mono-accent mt-10">All Projects</p>
        </FadeSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.filter((p) => !p.featured).map((project, i) => (
            <FadeSection key={project.id} delay={i * 80}>
              <div
                className={`group p-6 border rounded-sm bg-gradient-to-br ${project.color} ${project.borderColor} transition-all duration-300 h-full flex flex-col`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-9 h-9 rounded-sm bg-gold/10 flex items-center justify-center">
                    <project.icon className="w-4 h-4 text-gold" />
                  </div>
                  <span className={`text-xs font-mono-accent tracking-wide px-2 py-0.5 rounded-sm border ${statusColors[project.status]}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-xs font-mono-accent tracking-widest text-muted-foreground uppercase mb-2">{project.tag}</p>
                <h3
                  className="text-lg font-display font-bold text-foreground mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="text-xs font-mono-accent px-2 py-0.5 bg-border/30 text-muted-foreground rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
                <button className="inline-flex items-center gap-1.5 text-xs text-gold hover:text-gold-light transition-colors font-medium">
                  <ExternalLink className="w-3 h-3" /> View Project
                </button>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="container pb-20 md:pb-28">
        <FadeSection>
          <div className="p-8 md:p-12 border border-gold/20 rounded-sm bg-gradient-to-br from-gold/5 to-transparent text-center">
            <p className="text-xs tracking-[0.3em] text-gold uppercase mb-4 font-mono-accent">Collaborate</p>
            <h2
              className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Interested in AI Photography?
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8 text-sm leading-relaxed">
              I'm open to collaborations, consulting, and custom AI tool development for photographers and studios.
            </p>
            <a
              href="mailto:hello@lensandlight.com"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors duration-200"
              style={{ color: "oklch(0.085 0.005 60)" }}
            >
              Get in Touch
            </a>
          </div>
        </FadeSection>
      </section>

      <Footer />
    </div>
  );
}
