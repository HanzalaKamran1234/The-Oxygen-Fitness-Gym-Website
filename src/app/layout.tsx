import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The Oxygen Fitness Gym | Best Gym in DHA Karachi",
    template: "%s | The Oxygen Fitness Gym",
  },
  description:
    "Experience premium fitness at The Oxygen Fitness Gym in DHA Karachi. Elite personal training, high-end strength & functional training, cardio & HIIT zones. Join Karachi's top luxury fitness community today.",
  keywords: [
    "Best Gym in DHA Karachi",
    "Fitness Gym Karachi",
    "Personal Training Karachi",
    "Gym Near Me",
    "Fitness Center DHA Karachi",
    "Oxygen Gym Karachi",
    "Luxury Fitness Karachi",
  ],
  authors: [{ name: "The Oxygen Fitness Gym" }],
  creator: "The Oxygen Fitness Gym",
  publisher: "The Oxygen Fitness Gym",
  metadataBase: new URL("https://the-oxygen-fitness-gym-website.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Oxygen Fitness Gym | Premium Fitness Center DHA Karachi",
    description:
      "Unlock your ultimate performance and physical transformation at DHA Karachi's premier luxury gym. World-class equipment, certified expert trainers.",
    url: "https://the-oxygen-fitness-gym-website.vercel.app",
    siteName: "The Oxygen Fitness Gym",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/reception.jpg",
        width: 1200,
        height: 630,
        alt: "The Oxygen Fitness Gym Reception Area",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Oxygen Fitness Gym | Premium Gym in Karachi",
    description:
      "Unlock your ultimate performance at DHA Karachi's premier luxury gym. World-class equipment, certified expert trainers.",
    images: ["/images/reception.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Gym",
    "name": "The Oxygen Fitness Gym",
    "image": "https://the-oxygen-fitness-gym-website.vercel.app/images/reception.jpg",
    "url": "https://the-oxygen-fitness-gym-website.vercel.app",
    "telephone": "+923442522206",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "42C, 1st Floor, Stadium Lane, 03 Khayaban-e-Mujahid, Stadium Commercial Area, DHA",
      "addressLocality": "Karachi",
      "postalCode": "75500",
      "addressCountry": "PK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "24.810574",
      "longitude": "67.067332"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "06:00",
        "closes": "23:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "11:00",
        "closes": "18:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.7",
      "reviewCount": "55"
    }
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-neon-blue selection:text-black font-sans">
        {/* Global Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow pt-[80px] xl:pt-[88px]">{children}</main>

        {/* Global Footer */}
        <Footer />

        {/* Floating CTA */}
        <WhatsAppCTA />
      </body>
    </html>
  );
}
