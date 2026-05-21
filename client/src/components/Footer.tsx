/**
 * DESIGN: Dark Editorial — minimal footer with gold divider
 */
import { Link } from "wouter";
import { Camera, Instagram, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 mt-auto">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full border border-gold/60 flex items-center justify-center">
                <Camera className="w-3.5 h-3.5 text-gold" />
              </div>
              <span className="text-lg font-display font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                Magic<span className="text-gold">Sand</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Timeless moments captured in sand and light. Fine-art photography for portraits, events, landscapes, and editorial work.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a href="#" className="text-muted-foreground hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-gold transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="mailto:hello@magicsandphoto.com" className="text-muted-foreground hover:text-gold transition-colors" aria-label="Email">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono-accent tracking-widest text-gold uppercase">Navigation</h4>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/gallery", label: "Gallery" },
                { href: "/ai-projects", label: "AI Projects" },
                { href: "/appointment", label: "Book a Session" },
                { href: "/payment", label: "Payment" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono-accent tracking-widest text-gold uppercase">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>hello@magicsandphoto.com</p>
              <p>+1 (555) 000-0000</p>
              <p>Available Mon–Sat, 9am–6pm</p>
            </div>
            <Link
              href="/appointment"
              className="inline-block mt-2 px-5 py-2.5 text-sm font-semibold border border-gold/60 text-gold hover:bg-gold hover:text-background transition-all duration-200 rounded-sm tracking-wide"
            >
              Book a Session
            </Link>
          </div>
        </div>

        <div className="gold-divider my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Magic Sand Photography. All rights reserved.</p>
          <p className="font-mono-accent tracking-wide">Crafted with passion</p>
        </div>
      </div>
    </footer>
  );
}
