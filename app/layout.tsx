import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://www.hotelsadashiv.lxre.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hotel Sadashiv | Best Hotel in Omkareshwar near Mamleshwar Temple",
    template: "%s | Hotel Sadashiv Omkareshwar",
  },
  description:
    "Hotel Sadashiv – the most recommended hotel in Omkareshwar, Madhya Pradesh. Located on Mamleshwar Temple Road, behind Gajanand Ashram. Comfortable AC & Non-AC rooms, pure veg dining, 24/7 service. Book Now: +91 97547 22273.",
  keywords: [
    "Hotel Sadashiv",
    "Hotel in Omkareshwar",
    "Omkareshwar hotel",
    "hotel near Mamleshwar Temple",
    "hotel near Jyotirlinga Omkareshwar",
    "best hotel Omkareshwar",
    "budget hotel Omkareshwar",
    "Omkareshwar accommodation",
    "stay in Omkareshwar",
    "pilgrimage hotel Omkareshwar",
    "hotel near Narmada River Omkareshwar",
    "Omkareshwar dharamshala",
    "hotel Omkareshwar Madhya Pradesh",
    "Omkareshwar tour hotel",
    "hotel near 12 Jyotirlinga",
    "Omkareshwar yatra hotel",
  ],
  authors: [{ name: "Hotel Sadashiv" }],
  creator: "Hotel Sadashiv",
  publisher: "Hotel Sadashiv",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Hotel Sadashiv",
    title: "Hotel Sadashiv | Best Hotel in Omkareshwar near Mamleshwar Temple",
    description:
      "Comfortable stay near the sacred Mamleshwar Jyotirlinga in Omkareshwar. AC rooms, pure veg food, 24/7 reception. Call +91 97547 22273.",
    images: [
      {
        url: "/image1.jpeg",
        width: 1200,
        height: 630,
        alt: "Hotel Sadashiv Omkareshwar - Hotel Exterior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Sadashiv | Omkareshwar, Madhya Pradesh",
    description:
      "Best hotel near Mamleshwar Temple, Omkareshwar MP. Book your divine stay today!",
    images: ["/image1.jpeg"],
  },
  verification: {
    google: "google-site-verification-token", // replace with real token
  },
  category: "Hotel & Accommodation",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="geo.region" content="IN-MP" />
        <meta name="geo.placename" content="Omkareshwar" />
        <meta name="geo.position" content="22.24172;76.15483" />
        <meta name="ICBM" content="22.24172, 76.15483" />
      </head>
      <body>{children}</body>
    </html>
  );
}
