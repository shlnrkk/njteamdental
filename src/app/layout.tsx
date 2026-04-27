import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "NJ Team Dental Center | Family Dentist in Old Bridge, NJ | 732-679-3600",
  description:
    "Trusted family dentist in Old Bridge, NJ. General, cosmetic & emergency dentistry. Dental implants, teeth whitening, sedation dentistry. Saturday hours available. Book your appointment today.",
  keywords:
    "dentist Old Bridge NJ, family dentist Old Bridge, dental implants Old Bridge, emergency dentist Old Bridge, cosmetic dentistry Old Bridge, teeth whitening Old Bridge NJ",
  openGraph: {
    title: "NJ Team Dental Center | Family Dentist in Old Bridge, NJ",
    description:
      "Trusted family dental care in Old Bridge, NJ. From routine cleanings to dental implants and emergency care — your comfort is our priority.",
    type: "website",
    locale: "en_US",
    siteName: "NJ Team Dental Center",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "NJ Team Dental Center",
  image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=630&fit=crop",
  telephone: "+1-732-679-3600",
  email: "info@njteamdentalcenter.com",
  url: "https://www.njteamdentalcenter.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2515 Highway 516, Second Floor",
    addressLocality: "Old Bridge",
    addressRegion: "NJ",
    postalCode: "08857",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.3834,
    longitude: -74.3296,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:30",
      closes: "13:00",
    },
  ],
  priceRange: "$$",
  areaServed: {
    "@type": "City",
    name: "Old Bridge",
    containedInPlace: {
      "@type": "State",
      name: "New Jersey",
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Dental Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "General Dentistry" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dental Implants" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cosmetic Dentistry" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Emergency Dental Care" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Teeth Whitening" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Oral Surgery" } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Figtree:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
