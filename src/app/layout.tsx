
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://ninja-phi-brown.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Ninja - Free Online Developer Tools",
    template: "%s | Ninja",
  },

  description:
    "Simplify your development workflow with Ninja. Free online tools for JSON formatting, validation, Base64 encoding, JWT decoding, regex testing, hashing and more.",

  applicationName: "Ninja",

  keywords: [
    "free online developer tools",
    "developer utilities",
    "JSON formatter online",
    "JSON validator",
    "JSON minifier",
    "JSON to CSV converter",
    "Base64 encoder decoder",
    "URL encoder decoder",
    "JWT decoder online",
    "SHA256 hash generator",
    "Regex tester online",
    "Unix timestamp converter",
    "UUID generator",
    "HTML entity encoder decoder",
  ],

  authors: [{ name: "Ninja" }],
  creator: "Ninja",
  publisher: "Ninja",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Ninja - Free Online Developer Tools",
    description:
      "Your everyday developer toolkit. Format JSON, encode data, decode JWT tokens, test regex and more with free online tools.",
    url: siteUrl,
    siteName: "Ninja",
    locale: "en_US",
    type: "website",
    
  },

  

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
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
