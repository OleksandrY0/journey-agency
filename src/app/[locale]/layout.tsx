import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "./globals.scss";

const montserrat = Montserrat({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Journey Agency",
  description: "Візовий супровід та консьєрж сервіс",
};

export default async function RootLayout({
  children,
  params, // ЗМІНА 1: Більше не робимо деструктуризацію тут
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>; // ЗМІНА 2: Типізуємо як Promise
}>) {
  // ЗМІНА 3: Розпаковуємо locale через await
  const { locale } = await params;

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${montserrat.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
