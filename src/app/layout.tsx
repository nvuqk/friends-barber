import type { Metadata } from "next";
import { oswald, bebasNeue, dmSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Friends Barber | Ton barber a Champigny",
  description:
    "Friends Barber Shop a Champigny-sur-Marne. Coupes a partir de 12 euros. 38 Rue Albert Thomas, 94500 Champigny-sur-Marne.",
  keywords: [
    "barbier",
    "coiffeur",
    "Champigny-sur-Marne",
    "94500",
    "coupe homme",
    "barbe",
    "Friends Barber",
  ],
  openGraph: {
    title: "Friends Barber | Ton barber a Champigny",
    description:
      "Coupes a partir de 12 euros. Le spot du quartier qui a du style.",
    type: "website",
    locale: "fr_FR",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "Friends Barber",
  image: "/images/salon.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "38 Rue Albert Thomas",
    addressLocality: "Champigny-sur-Marne",
    postalCode: "94500",
    addressCountry: "FR",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "28",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:30",
      closes: "20:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "20:30",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${oswald.variable} ${bebasNeue.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
