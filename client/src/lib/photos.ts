/**
 * PHOTO GALLERY CONFIGURATION
 * ============================================================
 * To update your gallery photos, edit the arrays below.
 * Each photo entry has:
 *   - id: unique identifier
 *   - src: URL to the image (use CDN URLs from manus-upload-file --webdev)
 *   - alt: accessibility description
 *   - category: "portrait" | "landscape" | "street" | "events" | "abstract"
 *   - title: optional display title
 *   - featured: set true to show in the homepage featured section
 *
 * HOW TO REPLACE PHOTOS:
 * 1. Upload your images: manus-upload-file --webdev /path/to/your/photo.jpg
 * 2. Copy the returned CDN URL
 * 3. Replace the `src` value in the entry below
 * ============================================================
 */

export type PhotoCategory = "all" | "portrait" | "landscape" | "street" | "events" | "abstract";

export interface Photo {
  id: string;
  src: string;
  alt: string;
  category: Exclude<PhotoCategory, "all">;
  title?: string;
  featured?: boolean;
  aspectRatio?: "landscape" | "portrait" | "square";
}

// ─── REPLACE THESE WITH YOUR OWN PHOTOS ────────────────────
export const photos: Photo[] = [
  {
    id: "p1",
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
    alt: "Dramatic portrait with side lighting",
    category: "portrait",
    title: "Golden Hour Portrait",
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "p2",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    alt: "Mountain landscape at sunset",
    category: "landscape",
    title: "Alpine Dusk",
    featured: true,
    aspectRatio: "landscape",
  },
  {
    id: "p3",
    src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80",
    alt: "City skyline at night",
    category: "street",
    title: "City Lights",
    featured: true,
    aspectRatio: "landscape",
  },
  {
    id: "p4",
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    alt: "Wedding ceremony in golden light",
    category: "events",
    title: "The Ceremony",
    featured: false,
    aspectRatio: "landscape",
  },
  {
    id: "p5",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    alt: "Abstract light painting",
    category: "abstract",
    title: "Light Trails",
    featured: false,
    aspectRatio: "square",
  },
  {
    id: "p6",
    src: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=800&q=80",
    alt: "Fashion portrait outdoors",
    category: "portrait",
    title: "Editorial Look",
    featured: false,
    aspectRatio: "portrait",
  },
  {
    id: "p7",
    src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
    alt: "Forest aerial view",
    category: "landscape",
    title: "Forest Canopy",
    featured: false,
    aspectRatio: "landscape",
  },
  {
    id: "p8",
    src: "https://images.unsplash.com/photo-1444084316824-dc26d6657664?w=1200&q=80",
    alt: "Street photography at night",
    category: "street",
    title: "Midnight Walk",
    featured: false,
    aspectRatio: "landscape",
  },
  {
    id: "p9",
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    alt: "Couple at wedding reception",
    category: "events",
    title: "First Dance",
    featured: false,
    aspectRatio: "landscape",
  },
  {
    id: "p10",
    src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80",
    alt: "Car headlights in motion blur",
    category: "abstract",
    title: "Motion",
    featured: false,
    aspectRatio: "landscape",
  },
  {
    id: "p11",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80",
    alt: "Studio portrait with dramatic lighting",
    category: "portrait",
    title: "Studio Session",
    featured: false,
    aspectRatio: "portrait",
  },
  {
    id: "p12",
    src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&q=80",
    alt: "Desert landscape at dawn",
    category: "landscape",
    title: "Desert Dawn",
    featured: false,
    aspectRatio: "landscape",
  },
];

export const categories: { value: PhotoCategory; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "portrait", label: "Portrait" },
  { value: "landscape", label: "Landscape" },
  { value: "street", label: "Street" },
  { value: "events", label: "Events" },
  { value: "abstract", label: "Abstract" },
];
