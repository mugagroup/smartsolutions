import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CartProvider } from "@/components/CartProvider";

export const metadata: Metadata = {
  title: "Smart Solution MZ | Electrónicos de Alta Qualidade em Maputo",
  description:
    "Os melhores electrónicos em Moçambique — laptops, smartphones, tablets, consoles e acessórios com garantia e suporte local. Entrega rápida em Maputo.",
  keywords:
    "electrónicos, laptops, smartphones, tablets, consoles, acessórios, Maputo, Moçambique, Smart Solution MZ",
  openGraph: {
    title: "Smart Solution MZ | Electrónicos de Alta Qualidade em Maputo",
    description:
      "Os melhores electrónicos em Moçambique. Laptops, smartphones, tablets e mais — com garantia e suporte local.",
    type: "website",
    locale: "pt_MZ",
    siteName: "Smart Solution MZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className="dark">
      <body style={{ background: "#000000", color: "#FFFFFF" }}>
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
