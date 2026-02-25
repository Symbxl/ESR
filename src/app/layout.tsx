import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.esrheatingandcooling.com"),
  title: {
    default: "ESR Heating, Cooling & Refrigeration | Kansas City HVAC Services",
    template: "%s | ESR Heating, Cooling & Refrigeration",
  },
  description:
    "ESR Heating, Cooling & Refrigeration provides expert HVAC, plumbing, and electrical services in Kansas City, Raymore & surrounding areas. 30+ years experience. Available 24/7. Call (816) 288-9860.",
  keywords: [
    "HVAC Kansas City",
    "heating repair Raymore MO",
    "air conditioning Kansas City",
    "furnace repair",
    "AC installation",
    "refrigeration service",
    "plumbing Kansas City",
    "electrical contractor Raymore",
    "emergency HVAC service",
    "heat pump installation",
    "mini split installation",
    "commercial refrigeration",
    "ESR Heating and Cooling",
  ],
  openGraph: {
    title: "ESR Heating, Cooling & Refrigeration | Kansas City HVAC",
    description:
      "Locally owned HVAC, plumbing & electrical services. 30+ years experience. 24/7 emergency service. Serving Kansas City & all surrounding areas.",
    url: "https://www.esrheatingandcooling.com",
    siteName: "ESR Heating, Cooling & Refrigeration",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.esrheatingandcooling.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: "ESR Heating, Cooling & Refrigeration",
  image: "https://www.esrheatingandcooling.com/images/logo.png",
  url: "https://www.esrheatingandcooling.com",
  telephone: "+1-816-288-9860",
  email: "esrheatingandcooling@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "308 E Walnut St",
    addressLocality: "Raymore",
    addressRegion: "MO",
    postalCode: "64083",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 38.8017,
    longitude: -94.4679,
  },
  openingHoursSpecification: {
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
  priceRange: "$$",
  areaServed: [
    "Kansas City",
    "Raymore",
    "Peculiar",
    "Lee's Summit",
    "Belton",
    "Grandview",
    "Harrisonville",
    "Pleasant Hill",
  ],
  sameAs: [],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    bestRating: "5",
    ratingCount: "50",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
