
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ninja-phi-brown.vercel.app"),
  title: {
    default: "Ninja - Free Online Developer Tools",
    template: "%s | Ninja",
  },
  description:
    "Free online developer tools for JSON formatting, Base64 encoding, JWT decoding, regex testing and more. Simple utilities for developers.",
  keywords: [
    "developer tools",
    "JSON formatter",
    "JSON validator",
    "Base64 encoder",
    "JWT decoder",
    "online coding tools",
  ],
  openGraph: {
    title: "Ninja - Your Everyday Developer Toolkit",
    description:
      "Free and powerful online utilities for developers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
