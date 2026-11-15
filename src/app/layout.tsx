import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "CV ANDHARA KONVEKSI | Pabrik Konveksi & Garment Tangan Pertama Cirebon",
  description:
    "Produsen dan konveksi seragam terpercaya di Cirebon. Spesialis Kemeja PDH/PDL, Jas Almamater, Toga Wisuda, Jaket Varsity, Jersey Sublime Printing, dan Kaos Sablon dengan fasilitas mesin in-house lengkap.",
  keywords: [
    "Konveksi Cirebon",
    "CV Andhara Konveksi",
    "Bordir Komputer Cirebon",
    "Kemeja PDH Cirebon",
    "Jas Almamater Kampus",
    "Toga Wisuda Cirebon",
    "Jersey Sublime Printing",
    "Sablon Kaos Cirebon",
    "Jaket Varsity",
    "Pabrik Seragam Jawa Barat",
  ],
  authors: [{ name: "CV ANDHARA KONVEKSI" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/andhara-logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/images/andhara-logo.png" },
    ],
    shortcut: ["/favicon.ico"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900 min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
