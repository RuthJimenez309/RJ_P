import type { Metadata, Viewport } from "next";
import { Figtree, Shrikhand } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
const display = Shrikhand({ subsets: ["latin"], weight: "400", variable: "--font-display" });

export const metadata: Metadata = {
  title: { default: "Ruth Ayala | Ciberseguridad, fotografía y arte", template: "%s | Ruth Ayala" },
  description: "Portafolio interactivo de Ruth Ayala, ingeniera en Sistemas apasionada por la ciberseguridad, fotógrafa y artista en Tegucigalpa, Honduras.",
};

export const viewport: Viewport = { themeColor: "#ee93a5" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
