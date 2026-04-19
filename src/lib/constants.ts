// ╔═══════════════════════════════════════════════════════════╗
// ║  FRIENDS BARBER — CONFIGURATION                          ║
// ║  Modifie ce fichier pour mettre a jour le contenu du site ║
// ╚═══════════════════════════════════════════════════════════╝

export const BUSINESS = {
  // ─── Identite ───
  name: "Friends Barber",
  subtitle: "Barbershop",
  city: "Champigny-sur-Marne",
  department: "94",

  // ─── Coordonnees ───
  address: {
    street: "38 Rue Albert Thomas",
    city: "Champigny-sur-Marne",
    zip: "94500",
    full: "38 Rue Albert Thomas, 94500 Champigny-sur-Marne",
  },
  phone: "", // ex: "01 48 00 00 00"
  instagram: "nkcoiffure_94",
  instagramUrl: "https://www.instagram.com/nkcoiffure_94/",
  googleMapsUrl: "https://maps.app.goo.gl/HPrBotoHDfjVEbXa6",

  // ─── Avis Google ───
  googleRating: 4.9,
  googleReviewCount: 28,

  // ─── Horaires ───
  // Modifie les heures ici, le badge "Ouvert/Ferme" se met a jour auto
  hours: [
    { day: "Lundi", open: "9h30", close: "20h30", openTime: 930, closeTime: 2030 },
    { day: "Mardi", open: "9h30", close: "20h30", openTime: 930, closeTime: 2030 },
    { day: "Mercredi", open: "9h30", close: "20h30", openTime: 930, closeTime: 2030 },
    { day: "Jeudi", open: "9h30", close: "20h30", openTime: 930, closeTime: 2030 },
    { day: "Vendredi", open: "9h30", close: "20h30", openTime: 930, closeTime: 2030 },
    { day: "Samedi", open: "9h30", close: "20h30", openTime: 930, closeTime: 2030 },
    { day: "Dimanche", open: "10h00", close: "20h30", openTime: 1000, closeTime: 2030 },
  ],
} as const;

// ─── Services & Tarifs ───
// Ajoute/modifie/supprime des categories et items librement
export const SERVICES = [
  {
    category: "Coupes",
    items: [
      { name: "Coupe", price: 12 },
      { name: "Coupe + Barbe", price: 20 },
    ],
  },
  {
    category: "Barbe",
    items: [
      { name: "Taille de barbe", price: 10 },
    ],
  },
] as const;

// ─── Navigation ───
export const NAV_LINKS = [
  { label: "Accueil", href: "#hero" },
  { label: "Le salon", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Galerie", href: "#gallery" },
  { label: "Horaires", href: "#hours" },
  { label: "Contact", href: "#contact" },
] as const;

// ─── Galerie ───
// Pour ajouter des photos: place-les dans public/images/ et ajoute-les ici
// hasImage: true + src: "/images/nom.jpg" pour une vraie photo
// hasImage: false pour un placeholder "Bientot"
export const GALLERY_ITEMS = [
  { id: 1, label: "Le salon", hasImage: true, src: "/images/salon.jpg", span: "col-span-2 row-span-2" },
  { id: 2, label: "Bientot", hasImage: false, span: "col-span-1 row-span-1" },
  { id: 3, label: "Bientot", hasImage: false, span: "col-span-1 row-span-1" },
  { id: 4, label: "Bientot", hasImage: false, span: "col-span-1 row-span-2" },
  { id: 5, label: "Bientot", hasImage: false, span: "col-span-1 row-span-1" },
  { id: 6, label: "Bientot", hasImage: false, span: "col-span-1 row-span-1" },
] as const;

// ─── Marquee (bandeau defilant) ───
export const MARQUEE_ITEMS = [
  "Friends Barber",
  "Champigny-sur-Marne",
  "7j/7",
  "Coupes \u00b7 Barbe",
];
