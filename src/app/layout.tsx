import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

// next/font/google downloads and self-hosts these fonts at build time —
// no request to Google's servers from the visitor's browser, no layout
// shift, and each font is exposed as a CSS variable we wire into Tailwind
// below (see globals.css @theme block).
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Anything exported as `metadata` from a layout or page is read by Next.js
// and turned into <head> tags automatically — no manual <title> needed.
export const metadata: Metadata = {
  title: "FORGE & CO. — Tools for people building something.",
  description:
    "Small-batch, numbered tools for founders — notebooks, desk goods, and carry gear made to outlast the sprint.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone text-charcoal font-sans">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
