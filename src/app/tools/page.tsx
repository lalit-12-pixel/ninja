
import type { Metadata } from "next";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import ToolGrid from "../components/layout/ToolGrid";

export const metadata: Metadata = {
  title: "All Developer Tools | DevKitHub",
  description:
    "Explore free online developer tools including JSON Formatter, JSON Validator, Base64 Encoder, JWT Decoder, Regex Tester and more.",
  alternates: {
    canonical: "/tools",
  },
};

export default function ToolsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B1020] pt-28 pb-20">
        <section className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              All Developer Tools
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-[#94A3B8]">
              Explore our collection of free online tools designed to make
              your development workflow faster and easier.
            </p>
          </div>

          <ToolGrid />
        </section>
      </main>

      <Footer />
    </>
  );
}
