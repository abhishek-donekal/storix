import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tesla Phones | EXPLR9 Rugged Smartphone",
  description:
    "The Tesla EXPLR9 — IP68/IP69K rated, MIL-STD-810H certified rugged smartphone. Built for all terrain. Shop now.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-screen flex-col" style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}>
        <CartProvider>
          <Navbar />
          <main className="flex-1 pt-[112px]">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
