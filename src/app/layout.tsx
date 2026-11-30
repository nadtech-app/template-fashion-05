import type { Metadata } from "next";
import Header from "@/components/sites/egakids/Header";
import Footer from "@/components/sites/egakids/Footer";
import "./globals.css";

export const metadata: Metadata = { title: { default: "EGA Kids", template: "%s | EGA Kids" }, icons: "/favicon.ico" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Nunito:wght@400;500;600;700;800&display=swap" />
      </head>
      <body suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
