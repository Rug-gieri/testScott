import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IAssistente SEMEC",
  description: "Assistente virtual da Secretaria Municipal de Economia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
