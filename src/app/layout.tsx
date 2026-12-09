import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: 'Awesome Cakes "N" More | Custom Cakes, Baking Academy & Surprises',
  description:
    "Bespoke cakes, pastries, small chops, 10-week hands-on baking & cake decorating training, and unforgettable surprise event packages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased selection:bg-plum-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}