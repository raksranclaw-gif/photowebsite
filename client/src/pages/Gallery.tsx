/**
 * DESIGN: Dark Editorial — masonry gallery with category filter tabs
 * Photos are loaded from /lib/photos.ts — replace src URLs to update gallery
 */
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { photos, categories, type PhotoCategory } from "@/lib/photos";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>("all");
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState<string>("");

  const filtered = activeCategory === "all"
    ? photos
    : photos.filter((p) => p.category === activeCategory);

  const openLightbox = (src: string, alt: string) => {
    setLightboxPhoto(src);
    setLightboxAlt(alt);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxPhoto(null);
    document.body.style.overflow = "";
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      {/* Page header */}
      <section className="pt-28 md:pt-36 pb-10 container">
        <p className="text-xs tracking-[0.3em] text-gold uppercase mb-3 font-mono-accent">My Work</p>
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Portfolio
          <br />
          <em className="not-italic text-muted-foreground font-normal text-4xl md:text-5xl">Gallery</em>
        </h1>
        <div className="gold-divider mt-8" />
      </section>

      {/* Category filter */}
      <section className="container pb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 text-xs font-mono-accent tracking-widest uppercase rounded-sm transition-all duration-200 ${
                activeCategory === cat.value
                  ? "bg-gold text-background"
                  : "border border-border/60 text-muted-foreground hover:border-gold/50 hover:text-foreground"
              }`}
              style={activeCategory === cat.value ? { color: "oklch(0.085 0.005 60)" } : {}}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry-style gallery grid */}
      <section className="container pb-20 md:pb-28">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((photo, i) => (
            <div
              key={photo.id}
              className="break-inside-avoid img-hover rounded-sm overflow-hidden cursor-pointer relative group"
              onClick={() => openLightbox(photo.src.replace("w=800", "w=1400").replace("w=1200", "w=1600"), photo.alt)}
              style={{
                opacity: 0,
                animation: `fadeUp 0.6s ease forwards`,
                animationDelay: `${Math.min(i * 60, 500)}ms`,
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-400 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                  <ZoomIn className="w-6 h-6 text-white" />
                  {photo.title && (
                    <span className="text-xs text-white font-mono-accent tracking-widest uppercase">{photo.title}</span>
                  )}
                </div>
              </div>
              {/* Category badge */}
              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-mono-accent tracking-widest text-gold uppercase bg-background/80 px-2 py-1 rounded-sm">
                  {photo.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg font-display" style={{ fontFamily: "var(--font-display)" }}>No photos in this category yet.</p>
          </div>
        )}
      </section>

      {/* Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-8"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightboxPhoto}
            alt={lightboxAlt}
            className="max-w-full max-h-full object-contain rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Footer />
    </div>
  );
}
