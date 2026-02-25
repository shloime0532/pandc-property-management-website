import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "P&C Property Management | Full-Service Property Management in New Jersey",
  description: "P&C Property Management delivers end-to-end residential, commercial, and HOA management across New Jersey. Trusted by investors and property owners who demand results.",
  keywords: "property management New Jersey, residential property management NJ, commercial property management, HOA management New Jersey, Lakewood NJ property management",
  openGraph: {
    title: "P&C Property Management — New Jersey's Property Management Partner",
    description: "From single-family rentals to commercial portfolios and HOAs — P&C manages it all across New Jersey with professionalism and precision.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "P&C Property Management",
    description: "Full-service property management across New Jersey.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon-32.png",
    apple: "/apple-touch-icon.png",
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "P&C Property Management LLC",
              address: {
                "@type": "PostalAddress",
                streetAddress: "2 Pebble Way",
                addressLocality: "Lakewood",
                addressRegion: "NJ",
                postalCode: "08701",
                addressCountry: "US",
              },
              telephone: "(732) 292-5677",
              areaServed: "New Jersey",
              serviceType: "Property Management",
            }),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
