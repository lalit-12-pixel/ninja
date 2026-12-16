
import type { Metadata } from "next";

import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import Base64Converter from "../../components/tools/base64/Base64Converter";

export const metadata: Metadata = {
  title: "Base64 Encoder Decoder Online - Free Base64 Tool",
  description:
    "Encode text to Base64 and decode Base64 strings online for free. Supports Unicode, emojis, and special characters. No registration required.",
  alternates: {
    canonical: "/tools/base64",
  },
};

export default function Base64Page() {
  return (
    <main className="min-h-screen bg-[#0B1020]">
      <Navbar />
      <Base64Converter />
      <Footer />
    </main>
  );
}
