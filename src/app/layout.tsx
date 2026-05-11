import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "Syed Inzimam Ali Shah | Wildlife Conservation Biologist, Chitral Pakistan",
  description:
    "Portfolio of Syed Inzimam Ali Shah, a wildlife conservation biologist and researcher from Chitral, Pakistan. Biodiversity research, species distribution modelling, camera trapping, and citizen science across the Hindu Kush-Himalaya.",
  authors: [{ name: "Syed Inzimam Ali Shah" }],
  keywords: [
    "Syed Inzimam Ali Shah",
    "wildlife conservation biologist",
    "Chitral",
    "Pakistan",
    "biodiversity",
    "Hindu Kush Himalaya",
    "snow leopard",
    "camera trapping",
    "iNaturalist",
    "species distribution modelling",
    "ecology",
    "zoology",
    "forestry",
    "citizen science",
    "conservation research",
  ],
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  metadataBase: new URL("https://syedinzimam.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Syed Inzimam Ali Shah | Wildlife Conservation Biologist",
    description:
      "Biodiversity research, species distribution modelling, and field conservation work across Chitral and the Hindu Kush-Himalaya.",
    type: "profile",
    url: "https://syedinzimam.com/",
    images: ["/og-image.jpg"],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Inzimam Ali Shah | Wildlife Conservation Biologist",
    description:
      "Conservation biologist documenting biodiversity in Chitral, Pakistan and the Hindu Kush-Himalaya.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  other: {
    "theme-color": "#1a3c2a",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Syed Inzimam Ali Shah",
              jobTitle: "Wildlife Conservation Biologist",
              description:
                "Conservation biologist and researcher specializing in biodiversity, species distribution modelling, and citizen science in Chitral, Pakistan and the Hindu Kush-Himalaya.",
              url: "https://syedinzimam.com/",
              image: "https://syedinzimam.com/og-image.jpg",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Chitral",
                addressCountry: "PK",
              },
              knowsAbout: [
                "Wildlife Conservation",
                "Biodiversity Research",
                "Species Distribution Modelling",
                "Camera Trapping",
                "Citizen Science",
                "Forestry",
                "Zoology",
                "Ecology",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Syed Inzimam Ali Shah",
              url: "https://syedinzimam.com/",
              inLanguage: "en",
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
