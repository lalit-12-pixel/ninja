
import type { Metadata } from "next";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import HtmlEntityConverter from "../../components/tools/html-entity-converter/HtmlEntityConverter";

export const metadata: Metadata = {
  title: "HTML Entity Encoder and Decoder Online | DevKitHub",
  description:
    "Encode and decode HTML entities online for free. Convert special characters, HTML symbols, and Unicode characters directly in your browser.",
  alternates: {
    canonical: "/tools/html-entity-converter",
  },
};

export default function HtmlEntityConverterPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B1020]">
        <HtmlEntityConverter />
      </main>
      <Footer />
    </>
  );
}
