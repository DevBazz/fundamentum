import type { Metadata, Viewport } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Fundamentum | Luxury Living Redefined",
    template: "%s | Fundamentum",
  },
  description: "Curated luxury real estate across the world's most prestigious addresses. Experience architecture as art.",
  keywords: ["luxury real estate", "architecture", "Mayfair", "Monaco", "luxury properties"],
  authors: [{ name: "Fundamentum" }],
  creator: "Fundamentum",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Fundamentum",
    title: "Fundamentum | Luxury Living Redefined",
    description: "Curated luxury real estate across the world's most prestigious addresses.",
    images: [{ url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fundamentum | Luxury Living Redefined",
    description: "Curated luxury real estate across the world's most prestigious addresses.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${bebasNeue.variable} ${dmSans.variable} antialiased`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
