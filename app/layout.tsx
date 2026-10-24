import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";

import { SiteShell } from "@/components/layout/site-shell";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { productionSiteUrl } from "@/lib/site";

import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(productionSiteUrl),
  title: {
    default: "Taher - Digital Marketing Portfolio",
    template: "%s | Taher",
  },
  description: "Digital marketing portfolio.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Taher - Digital Marketing Portfolio",
    description: "Digital marketing portfolio.",
    siteName: "Taher - Digital Marketing Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Taher - Digital Marketing Portfolio",
    description: "Digital marketing portfolio.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${manrope.variable}`}>
        <MotionProvider>
          <Navbar />
          <SiteShell>{children}</SiteShell>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
