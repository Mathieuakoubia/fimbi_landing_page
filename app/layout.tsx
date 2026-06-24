import type { Metadata } from "next";
import { Comfortaa, Sofia_Sans } from "next/font/google";
import "./globals.css";

const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin"],
});

const sofiaSans = Sofia_Sans({
  variable: "--font-sofia-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fimbi - La communaute securisee entre femmes",
  description:
    "Fimbi est l'application communautaire 100% feminine pour creer des liens authentiques, decouvrir des activites locales et echanger dans un espace verifie et bienveillant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${comfortaa.variable} ${sofiaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
