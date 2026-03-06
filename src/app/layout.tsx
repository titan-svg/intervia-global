import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Intervia Global Solutions | Comercio Exterior y Logística",
  description: "Soluciones integrales en comercio internacional, logística global y cadena de suministro. Conectamos mercados y optimizamos operaciones para impulsar su negocio.",
  keywords: "comercio exterior, logística internacional, supply chain, importación, exportación, cadena de suministro, México",
  openGraph: {
    title: "Intervia Global Solutions",
    description: "Conectamos mercados globales con soluciones integrales en comercio exterior y logística.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
