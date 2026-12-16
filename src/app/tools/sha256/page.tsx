
import type { Metadata } from "next";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import Sha256Generator from "../../components/tools/sha256-generator/Sha256Generator";

export const metadata: Metadata = {
  title: "SHA-256 Hash Generator Online | DevKitHub",
  description:
    "Generate SHA-256 hashes online for free. Hash text using the browser's Web Crypto API without uploading data.",
  alternates: {
    canonical: "/tools/sha256-generator",
  },
};

export default function Sha256GeneratorPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B1020]">
        <Sha256Generator />
      </main>
      <Footer />
    </>
  );
}
