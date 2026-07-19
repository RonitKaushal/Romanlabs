import type { Metadata } from "next";
import { Geist, Space_Grotesk, Caveat } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";
import FloatingStickers from "@/components/FloatingStickers";
import LenisProvider from "@/components/LenisProvider";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Roman Labs | Digital Products by Ronit Kaushal",
  description:
    "A creative laboratory where digital experiments become products. Built for creators, designers, and the curious.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${geist.variable} ${spaceGrotesk.variable} ${caveat.variable}`}>
        <ThemeProvider>
          <CartProvider>
            <LenisProvider>
              <FloatingStickers />
              <ClientLayout>
                <Navigation />
                {children}
                <Footer />
              </ClientLayout>
            </LenisProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
