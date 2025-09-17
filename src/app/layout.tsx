import type { Metadata } from "next";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientWrapper from "@/components/ClientWrapper";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mags07.com/"), // Replace with your actual domain
  title: {
    default:
      "MAGS - Premium Aluminum Window Systems | India's Leading Glazing Solutions",
    template: "%s | MAGS - Premium Window Systems",
  },
  description:
    "Discover energy-efficient premium aluminum window and door systems by MAGS. India's trusted architectural glazing solutions provider for modern buildings. Crafted with precision engineering.",
  authors: [{ name: "AIPoweredDev", url: "https://aipowereddev.in" }],
  creator: "AIPoweredDev Team",
  publisher: "AIPoweredDev",
  category: "Architecture & Construction",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Additional structured data for better SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "MAGS",
              description:
                "Premium aluminum window and door systems manufacturer",
              url: "https://www.mags07.com/",

              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                areaServed: "IN",
                availableLanguage: "English",
              },

              founder: {
                "@type": "Organization",
                name: "AIPoweredDev",
                url: "https://aipowereddev.in",
              },
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning={true}>
        <ClientWrapper>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ClientWrapper>
      </body>
    </html>
  );
}
