import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AVYMA GmbH | PLM, CAD & KI Beratung | Automatisierungslösungen",
  description: "AVYMA GmbH - Ihr Partner für PLM, CAD und KI Beratung. Wir implementieren kundenspezifische Automatisierungen für die digitale Transformation Ihres Unternehmens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-background antialiased">
        {children}
      </body>
    </html>
  );
}
