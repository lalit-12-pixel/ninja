
import type { Metadata } from "next";

import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import JsonMinifier from "../../components/tools/json-minifier/JsonMinifier";

export const metadata: Metadata = {
  title: "JSON Minifier Online - Minify JSON for Free",
  description:
    "Minify JSON online for free. Remove unnecessary whitespace, reduce JSON file size, and copy or download compressed JSON instantly.",
  alternates: {
    canonical: "/tools/json-minifier",
  },
};

export default function JsonMinifierPage() {
  return (
    <main className="min-h-screen bg-[#0B1020]">
      <Navbar />
      <JsonMinifier />
      <Footer />
    </main>
  );
}
