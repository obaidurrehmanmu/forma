import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Forma — Your files, in the right format",
    template: "%s | Forma",
  },
  description:
    "Convert documents, PDFs, images and spreadsheets with a simple, thoughtful online file toolkit. Upload, convert and download.",
  applicationName: "Forma",
  keywords: [
    "online file converter",
    "PDF converter",
    "Word to PDF",
    "PDF to Word",
    "image to PDF",
    "Excel to PDF",
    "document converter",
  ],
  openGraph: {
    title: "Forma — Your files, in the right format",
    description: "A simpler way to convert and manage your files.",
    siteName: "Forma",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
