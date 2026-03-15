import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KashLink - Recevez vos paiements avec un simple lien",
  description: "Créez une page de paiement en quelques secondes et partagez-la avec vos clients. Solution de paiement simple pour freelances et créateurs.",
  keywords: ["paiement en ligne", "freelance", "lien de paiement", "Flutterwave", "KashLink"],
  authors: [{ name: "KashLink" }],
  openGraph: {
    title: "KashLink - Recevez vos paiements avec un simple lien",
    description: "Créez une page de paiement en quelques secondes et partagez-la avec vos clients.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "KashLink - Recevez vos paiements avec un simple lien",
    description: "Créez une page de paiement en quelques secondes et partagez-la avec vos clients.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <ClientBody className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </ClientBody>
    </html>
  );
}
