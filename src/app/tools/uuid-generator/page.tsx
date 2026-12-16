
import type { Metadata } from "next";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import UuidGenerator from "../../components/tools/uuid-generator/UuidGenerator";

export const metadata: Metadata = {
  title: "UUID Generator Online - Generate UUID v4 | DevKitHub",
  description:
    "Generate random UUID v4 identifiers online for free. Create multiple UUIDs, copy them, and download them instantly.",
  alternates: {
    canonical: "/tools/uuid-generator",
  },
};

export default function UuidGeneratorPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B1020]">
        <UuidGenerator />
      </main>
      <Footer />
    </>
  );
}
