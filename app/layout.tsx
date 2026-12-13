import type { Metadata } from "next";
import "./globals.css";

// Мета
export const metadata: Metadata = {
  title: "Nikita Anfinogentov — Portfolio for the Session",
  description: "Personal portfolio of Nikita Anfinogentov, junior web designer & data scientist.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Тут пока ru, дальше уже сам меняю lang в page.tsx
    <html lang="ru" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
