
import type { Metadata } from "next";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import JwtDecoder from "../../components/tools/jwt-decoder/JwtDecoder";

export const metadata: Metadata = {
  title: "JWT Decoder - Decode JSON Web Tokens | DevKitHub",
  description:
    "Decode JWT tokens online. Inspect JWT headers, payloads, claims, and expiration dates with this free browser-based developer tool.",
  alternates: {
    canonical: "/tools/jwt-decoder",
  },
};

export default function JwtDecoderPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B1020]">
        <JwtDecoder />
      </main>
      <Footer />
    </>
  );
}
