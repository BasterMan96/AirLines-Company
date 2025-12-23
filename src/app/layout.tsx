import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Авиауслуги - Дополнительные услуги для пассажиров",
  description: "MVP сервиса дополнительных услуг для авиапассажиров",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
