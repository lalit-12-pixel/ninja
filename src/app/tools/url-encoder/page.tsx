
import type { Metadata } from "next";

import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import UrlEncoder from "../../components/tools/url-encoder/UrlEncoder";

export const metadata: Metadata = {
  title: "URL Encoder Decoder Online - Free URL Encoding Tool",
  description:
    "Encode and decode URLs online for free. Supports encodeURI, encodeURIComponent, percent encoding, and URL decoding.",
  alternates: {
    canonical: "/tools/url-encoder",
  },
};

export default function UrlEncoderPage() {
  return (
    <main className="min-h-screen bg-[#0B1020]">
      <Navbar />
      <UrlEncoder />
      <Footer />
    </main>
  );
}
