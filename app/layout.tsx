import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Selected Works & Case Studies — Alex Chen",
  description: "A selection of product design systems, editorial platforms, and interactive tools by Alex Chen.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
