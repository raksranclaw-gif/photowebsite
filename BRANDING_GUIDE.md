# Magic Sand Photography — Branding Guide

## Brand Identity

**Studio Name:** Magic Sand Photography  
**Tagline:** Timeless moments captured in sand and light  
**Email:** hello@magicsandphoto.com  
**Website:** magicsandphoto.com

---

## Color Palette

### Primary Colors

| Color | Value | Usage |
|-------|-------|-------|
| **Near-Black** | `oklch(0.085 0.005 60)` / `#0A0A0A` | Background, text on light surfaces |
| **Warm Off-White** | `oklch(0.93 0.008 65)` / `#F5F0EB` | Primary text, foreground |
| **Warm Gold** | `oklch(0.72 0.12 75)` / `#C9A84C` | Accents, CTAs, highlights |
| **Gold Light** | `oklch(0.82 0.1 75)` | Hover states, secondary accents |

### Secondary Colors

| Color | Value | Usage |
|-------|-------|-------|
| **Dark Card** | `oklch(0.11 0.006 60)` | Card backgrounds, containers |
| **Muted Foreground** | `oklch(0.55 0.01 65)` | Secondary text, captions |
| **Border** | `oklch(0.22 0.008 60)` | Dividers, borders |

---

## Typography

### Font Stack

| Use | Font | Weight | Size |
|-----|------|--------|------|
| **Headlines** | Playfair Display (Serif) | 400, 600, 700, 900 | 32px–96px |
| **Body Text** | DM Sans (Geometric Sans) | 300, 400, 500, 600 | 14px–18px |
| **Accents/Labels** | JetBrains Mono (Monospace) | 400, 500 | 10px–14px |

### Hierarchy

- **H1 (Hero):** Playfair Display, 900, 72–96px, leading 0.95
- **H2 (Section):** Playfair Display, 700, 48–64px
- **H3 (Subsection):** Playfair Display, 600, 24–32px
- **Body:** DM Sans, 400, 16px, leading 1.6
- **Small:** DM Sans, 400, 14px
- **Label:** JetBrains Mono, 500, 12px, uppercase, 0.3em letter-spacing

---

## Visual Elements

### Logo

The Magic Sand Photography logo consists of:
- **Icon:** Camera silhouette in a rounded square border
- **Color:** Warm gold (`#C9A84C`)
- **Wordmark:** "Magic" + "Sand" with "Sand" highlighted in gold
- **Font:** Playfair Display, semibold

### Film Grain Texture

A subtle film grain overlay is applied to hero sections and backgrounds for an analog, editorial feel. This is achieved via CSS noise texture at 35% opacity.

### Gold Divider Lines

Horizontal dividers use a gradient from transparent → gold → transparent at 40% opacity to separate sections elegantly.

### Hover Effects

- **Images:** Scale 1.05 on hover with fade overlay
- **Links:** Gold underline slide animation
- **Buttons:** Transition to lighter gold (`#E8D5A0`)
- **Cards:** Border color transitions to gold/50

---

## Design Principles

1. **Dark Editorial Aesthetic** — Near-black backgrounds maximize photo impact
2. **Luxury & Sophistication** — Warm gold accents convey premium quality
3. **Asymmetric Layouts** — Avoid centered, uniform grids; use masonry and offset designs
4. **Typography-Driven** — Serif headlines do structural work; hierarchy guides the eye
5. **Whitespace as Design** — Ample spacing between sections creates breathing room
6. **Film Aesthetic** — Grain texture, warm tones, and soft shadows evoke analog photography
7. **Smooth Animations** — Fade-up on scroll, parallax on hero, scale on hover

---

## Generated Assets

All hero images and visual assets were generated with AI to match the dark editorial aesthetic:

| Asset | Filename | Usage |
|-------|----------|-------|
| **Studio Hero** | `hero-main.webp` | Homepage hero section |
| **Portrait Hero** | `hero-portrait.webp` | Featured gallery image |
| **Landscape Hero** | `hero-landscape.webp` | Featured gallery image |
| **AI Projects Hero** | `ai-projects-hero.webp` | AI Projects section |
| **Texture Overlay** | `gallery-texture.jpg` | Background grain pattern |

All images are hosted on CDN and can be replaced by uploading new versions with `manus-upload-file --webdev`.

---

## Implementation Notes

### Customization

To customize the branding further:

1. **Colors:** Edit CSS variables in `client/src/index.css` (`:root` section)
2. **Typography:** Add/change Google Fonts in `client/index.html`
3. **Content:** Update text in individual page components (`client/src/pages/`)
4. **Photos:** Replace CDN URLs in `client/src/lib/photos.ts`

### Payment Methods

The Payment page includes placeholders for:
- **Venmo:** `@MagicSandPhoto` (update with your handle)
- **PayPal:** `paypal.me/MagicSandPhoto` (update with your link)
- **Stripe:** Ready for integration after upgrading to web-db-user

### Contact Information

- **Email:** hello@magicsandphoto.com
- **Phone:** +1 (555) 000-0000 (update in Footer)
- **Social:** Instagram & Twitter links in Footer (add your handles)

---

## Brand Voice

Magic Sand Photography communicates with:
- **Elegance:** Refined, sophisticated language
- **Authenticity:** Personal, genuine connection with clients
- **Artistry:** Emphasis on creative vision and storytelling
- **Professionalism:** Clear, trustworthy, detail-oriented

---

## File Structure

```
photography-portfolio/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx          ← Hero, featured work, services
│   │   │   ├── Gallery.tsx       ← Photo gallery with filters
│   │   │   ├── AiProjects.tsx    ← AI photography projects
│   │   │   ├── Appointment.tsx   ← Booking form
│   │   │   └── Payment.tsx       ← Payment methods
│   │   ├── components/
│   │   │   ├── Navbar.tsx        ← Navigation header
│   │   │   └── Footer.tsx        ← Footer with contact
│   │   ├── lib/
│   │   │   └── photos.ts         ← Gallery photo config
│   │   └── index.css             ← Global styles & tokens
│   └── index.html                ← HTML entry point
├── BRANDING_GUIDE.md             ← This file
├── PHOTOS_README.md              ← How to update photos
└── README.md                     ← Development guide
```

---

## Next Steps

1. **Personalize Contact Info** — Update phone, social handles in Footer
2. **Add Payment Methods** — Replace Venmo/PayPal placeholders with your real accounts
3. **Upload Your Photos** — Use `manus-upload-file --webdev` to replace gallery images
4. **Customize Copy** — Update descriptions, taglines, and service offerings
5. **Set Up Analytics** — Configure your analytics dashboard in the Management UI

---

*Created with Dark Editorial design philosophy. All assets tied to Magic Sand Photography brand identity.*
