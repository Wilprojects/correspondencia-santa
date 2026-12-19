import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa",
  description:
    "Escribe tu carta, envíala al Polo Norte y recibe una postal especial de Santa Claus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
