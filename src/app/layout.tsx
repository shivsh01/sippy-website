import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bagel_Fat_One, Figtree } from "next/font/google";
import "./globals.css";

const display = Bagel_Fat_One({
  variable: "--font-bagel",
  weight: "400",
  subsets: ["latin"],
});

const body = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sippy: a water reminder that walks onto your screen",
  description:
    "Sippy walks onto your Windows desktop, asks you to take a sip of water, and walks off again. Free for Windows 11.",
};

export const viewport: Viewport = {
  themeColor: "#072B1C",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
