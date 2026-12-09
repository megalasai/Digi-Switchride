import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE, BASE_PATH, asset } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const publicOrigin = BASE_PATH
  ? "https://fleetel-switchride-pmxt5.ondigitalocean.app"
  : SITE.origin;
const logoIcon = asset("/logo.png");

export const metadata: Metadata = {
  metadataBase: new URL(publicOrigin),
  title: { default: `${SITE.legalName} | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description: `${SITE.tagline}. Electric scooter rentals, store, battery swapping and fleet solutions in ${SITE.city}. ${SITE.origin}`,
  icons: {
    icon: [
      { url: logoIcon, type: "image/png" },
      { url: asset("/favicon.png"), type: "image/png" },
    ],
    shortcut: logoIcon,
    apple: [{ url: logoIcon, type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href={logoIcon} type="image/png" />
        <link rel="shortcut icon" href={logoIcon} type="image/png" />
        <link rel="apple-touch-icon" href={logoIcon} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
