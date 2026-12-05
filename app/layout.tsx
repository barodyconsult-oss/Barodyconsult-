import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://barody.com.ng"),
  title: {
    default: "Barody Consult | Digital Marketing, Brand Design, Web & AI Solutions in Lagos",
    template: "%s | Barody Consult",
  },
  description:
    "Barody Consult is a premier digital marketing, brand identity, web development, and AI business automation agency in Lagos, Nigeria.",
  keywords: [
    "Digital Marketing Agency Lagos",
    "Brand Identity Design Lagos",
    "Web Design Company Lagos",
    "AI Business Automation Nigeria",
    "Barody Consult",
  ],
  alternates: {
    canonical: "https://barody.com.ng/",
  },
  verification: {
    google: "Lu9U5rUVZ4ka8PAgr69EN9FigEa_wMeEI0dmLXGI5Js",
  },
  openGraph: {
    type: "website",
    siteName: "Barody Consult",
    url: "https://barody.com.ng/",
    title: "Barody Consult | Digital Marketing, Brand Design, Web & AI Solutions in Lagos",
    description:
      "Strategic digital marketing, executive brand identity, high-converting web platforms, and AI business automation in Lagos, Nigeria.",
    images: [
      {
        url: "https://barody.com.ng/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Barody Consult — Digital Marketing, Brand Design, Web & AI Solutions in Lagos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@barody_ng",
    creator: "@barody_ng",
    title: "Barody Consult | Digital Marketing, Brand Design, Web & AI Solutions in Lagos",
    description:
      "Strategic digital marketing, executive brand identity, high-converting web platforms, and AI business automation in Lagos, Nigeria.",
    images: ["https://barody.com.ng/og-preview.jpg"],
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect x='2' y='2' width='60' height='60' rx='15' fill='%230B1120' stroke='%23D4AF37' stroke-width='3'/%3E%3Crect x='17' y='11' width='11' height='41' rx='5.5' fill='%23E10600'/%3E%3Ccircle cx='35' cy='38' r='14' fill='%23E10600' stroke='%23FDE68A' stroke-width='1.5'/%3E%3Ccircle cx='35' cy='38' r='8.5' fill='none' stroke='%23FFFFFF' stroke-width='1.8'/%3E%3Cellipse cx='35' cy='38' rx='4' ry='8.5' fill='none' stroke='%23FFFFFF' stroke-width='1.5'/%3E%3Cline x1='26.5' y1='38' x2='43.5' y2='38' stroke='%23FFFFFF' stroke-width='1.5'/%3E%3C/svg%3E",
        type: "image/svg+xml",
      },
    ],
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Barody Consult",
    url: "https://barody.com.ng/",
    logo: "https://barody.com.ng/a_clean_graphic_logo_image_on_a_transparent_backgr.png",
    image: "https://barody.com.ng/og-preview.jpg",
    description:
      "Barody Consult is a premier digital agency and consulting firm in Lagos, Nigeria specializing in Digital Marketing, Graphic Design & Brand Identity, Web Solutions, and AI Business Automation.",
    telephone: "+2348034292230",
    email: "barodyconsult@gmail.com",
    priceRange: "₦50,000 - ₦1,500,000+",
    sameAs: [
      "https://www.facebook.com/barody_ng",
      "https://x.com/barody_ng",
      "https://www.instagram.com/barody_ng",
      "https://www.linkedin.com/company/barony-consult",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressRegion: "Lagos State",
      addressCountry: "NG",
    },
    areaServed: [
      { "@type": "City", name: "Lagos" },
      { "@type": "Country", name: "Nigeria" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital & AI Consulting Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Marketing & Brand Growth",
            url: "https://barody.com.ng/digital-marketing-lagos",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Graphic Design & Visual Identity",
            url: "https://barody.com.ng/brand-identity-design",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Solutions & Digital Experiences",
            url: "https://barody.com.ng/web-design-lagos",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Support & Business Automation",
            url: "https://barody.com.ng/ai-automation-consulting",
          },
        },
      ],
    },
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-slateDark-900 text-slate-100 font-sans antialiased selection:bg-champagne-500 selection:text-slateDark-950 overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
