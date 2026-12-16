
import type { Metadata } from "next";

import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import JsonToCsv from "../../tools/json-to-csv/JsonToCsv";

export const metadata: Metadata = {
  title: "JSON to CSV Converter Online - Free JSON Converter",
  description:
    "Convert JSON arrays to CSV online for free. Automatically detect columns, copy CSV output, and download CSV files instantly.",
  alternates: {
    canonical: "/tools/json-to-csv",
  },
};

export default function JsonToCsvPage() {
  return (
    <main className="min-h-screen bg-[#0B1020]">
      <Navbar />
      <JsonToCsv />
      <Footer />
    </main>
  );
}
