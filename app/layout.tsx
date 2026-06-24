import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amy Issa Diouf — Développeuse web & transformation digitale",
  description:
    "Portfolio d'Amy Issa Diouf, Développeuse web & transformation digitale basée à Dakar, Sénégal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
