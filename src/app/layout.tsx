import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1552C8",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.andharagroup.com"),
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
  openGraph: {
    title: "CV ANDHARA KONVEKSI | Pabrik Konveksi & Garment Tangan Pertama Cirebon",
    description:
      "Produsen & konveksi seragam terpercaya di Cirebon. Spesialis Kemeja PDH/PDL, Jas Almamater, Toga Wisuda, Jaket Varsity, Jersey Sublime Printing, dan Kaos Sablon dengan fasilitas mesin in-house lengkap.",
    url: "https://www.andharagroup.com",
    siteName: "CV ANDHARA KONVEKSI",
    images: [
      {
        url: "/images/andhara-logo.png",
        width: 800,
        height: 800,
        alt: "Logo CV ANDHARA KONVEKSI Cirebon",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV ANDHARA KONVEKSI | Pabrik Konveksi & Garment Tangan Pertama Cirebon",
    description: "Produsen seragam terpercaya di Cirebon dengan fasilitas mesin bordir & sablon in-house lengkap.",
    images: ["/images/andhara-logo.png"],
  },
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;600&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body className="antialiased bg-[#FCFCFE] text-[#0B1220] min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
