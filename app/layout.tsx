import type { Metadata } from "next";
import { Noto_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({ subsets: ["latin"], variable: "--font-serif" });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "Alex Chen — Senior Design Engineer & Frontend Architect",
  description: "Design systems, creative engineering, and thoughtful digital interfaces by Alex Chen.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${notoSerif.variable} ${plusJakartaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
