import type { Metadata } from "next";
import { Archivo, Bodoni_Moda } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], variable: "--font-archivo" });
const serif = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni" });
const description = "Explore mechanical chronometers: dial loupe, night lume, editions and private viewing.";

export const metadata: Metadata = {
  metadataBase: new URL("https://watchespro.vercel.app"),
  title: { default: "Watches Pro | Mechanical Chronometers", template: "%s | Watches Pro" },
  description,
  openGraph: { type: "website", siteName: "Watches Pro", title: "Watches Pro", description, url: "/" },
  twitter: { card: "summary_large_image", title: "Watches Pro", description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><LenisProvider>{children}</LenisProvider></body>
    </html>
  );
}