import type { Metadata } from "next";
import "../styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTA from "@/components/layout/CTA";

export const metadata: Metadata = {
  title: "Électricien Marseille | Dépannage Électricité 24h/24 & 7j/7 en Urgence",
  description:
    "Électricien certifié à Marseille pour dépannage rapide, installation et mise aux normes NF C15-100. Intervention en moins de 30 minutes. Devis gratuit. Urgence électricité : 07 56 93 52 00.",
  keywords: [
    "électricien Marseille",
    "dépannage électrique Marseille",
    "urgence électricien 13000",
    "installation électrique Marseille",
    "mise aux normes NF C15-100 Marseille",
    "tableau électrique Marseille",
    "panne de courant Marseille",
    "réparation électrique Marseille",
    "électricien pas cher Marseille",
    "artisan électricien Marseille",
    "dépannage électricité 24h/24 Marseille",
  ],
  authors: [
    { name: "SOS Électricien Marseille Expert", url: "https://electricienmarseille-expert.fr" },
  ],
  creator: "SOS Électricien Marseille Expert",
  publisher: "SOS Électricien Marseille Expert",
  metadataBase: new URL("https://electricienmarseille-expert.fr"),
  openGraph: {
    title: "SOS Électricien Marseille - Dépannage & Urgence 24/7",
    description:
      "Intervention express d'un électricien certifié à Marseille et dans toute la région PACA. Urgences électriques, dépannages, installations et mises aux normes.",
    url: "https://electricienmarseille-expert.fr",
    siteName: "SOS Électricien Marseille Expert",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/og-image-marseille.jpg",
        width: 1200,
        height: 630,
        alt: "Électricien professionnel à Marseille en intervention d'urgence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SOS Électricien Marseille - Intervention Rapide 24/7",
    description:
      "Dépannage électrique à Marseille en moins de 30 minutes, devis gratuit, électricien certifié et disponible 24h/24.",
    images: ["/images/og-image-marseille.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  themeColor: "#1D3557",
  alternates: {
    canonical: "https://electricienmarseille-expert.fr",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "FR-13",
    "geo.placename": "Marseille",
    "geo.position": "43.2965;5.3698",
    "ICBM": "43.2965, 5.3698",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        {/* Polices optimisées */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Données structurées JSON-LD pour Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Electrician",
              name: "SOS Électricien Marseille Expert",
              image: "https://electricienmarseille-expert.fr/images/og-image-marseille.jpg",
              "@id": "https://electricienmarseille-expert.fr",
              url: "https://electricienmarseille-expert.fr",
              telephone: "+33756935200",
              address: {
                "@type": "PostalAddress",
                streetAddress: "24 Rue de la République",
                addressLocality: "Marseille",
                postalCode: "13001",
                addressCountry: "FR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 43.2965,
                longitude: 5.3698,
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
                    "Sunday",
                  ],
                  opens: "00:00",
                  closes: "23:59",
                },
              ],
              sameAs: [
                "https://www.facebook.com/electricienmarseille",
                "https://www.instagram.com/electricienmarseille",
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <Header />
        <CTA />
        {children}
        <Footer />
      </body>
    </html>
  );
}
