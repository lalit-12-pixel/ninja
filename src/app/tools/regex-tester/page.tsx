
import type { Metadata } from "next";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import RegexTester from "../../components/tools/regex-tester/RegexTester";

export const metadata: Metadata = {
  title: "Regex Tester Online - Regular Expression Tester | DevKitHub",
  description:
    "Test regular expressions online with live match details, capture groups, flags, and highlighted results. Free JavaScript regex tester.",
  alternates: {
    canonical: "/tools/regex-tester",
  },
};

export default function RegexTesterPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B1020]">
        <RegexTester />
      </main>
      <Footer />
    </>
  );
}
