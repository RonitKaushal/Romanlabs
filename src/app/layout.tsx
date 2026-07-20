import type { Metadata } from "next";
import { Space_Grotesk, Ubuntu_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import RouteChrome from "@/components/RouteChrome";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";
import LenisProvider from "@/components/LenisProvider";

const ubuntuMono = Ubuntu_Mono({
  variable: "--font-ubuntu-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Roman Labs | Made Digital. Made Physical. Made Weird.",
    template: "%s | Roman Labs",
  },
  description:
    "Fan-made PS5 and PS4 replacement cover artwork available as print-ready digital files or professionally printed display cases.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${ubuntuMono.variable} ${spaceGrotesk.variable}`}>
        <ThemeProvider>
          <CartProvider>
            <LenisProvider>
              <ClientLayout>
                <RouteChrome>{children}</RouteChrome>
              </ClientLayout>
            </LenisProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
