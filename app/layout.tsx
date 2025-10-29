import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Resolute Path",
  description:
    "A comprehensive ebook guiding masculine men to lead with purpose, discipline, and integrity."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
