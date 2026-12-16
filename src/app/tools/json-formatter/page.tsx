
import type { Metadata } from "next";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import JsonFormatter from "../../components/tools/json-formatter/JsonFormatter";

export const metadata: Metadata = {
  title: "JSON Formatter Online - Format, Minify & Validate JSON",
  description:
    "Free online JSON formatter. Format, minify, validate and beautify JSON instantly with syntax highlighting. No registration required.",
  alternates: {
    canonical: "/tools/json-formatter",
  },
};

export default function JsonFormatterPage() {
  return (
    <main className="min-h-screen bg-[#0B1020]">
      <Navbar />
      <JsonFormatter />
      <Footer />
    </main>
  );
}
