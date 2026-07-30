import type { Metadata } from "next";
import { Bitter, Castoro } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const bitter = Bitter({
  variable: "--font-bitter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const castoro = Castoro({
  variable: "--font-castoro",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Studio Miolla | Consulenza Fiscale e del Lavoro",
  description:
    "Studio professionale di consulenza fiscale e del lavoro a Bari. Assistenza personalizzata per privati e imprese.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${bitter.variable} ${castoro.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
