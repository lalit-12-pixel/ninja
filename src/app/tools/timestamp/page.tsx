
import type { Metadata } from "next";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import UnixTimestampConverter from "../../components/tools/unix-timestamp-converter/UnixTimestampConverter";

export const metadata: Metadata = {
  title: "Unix Timestamp Converter Online | DevKitHub",
  description:
    "Convert Unix timestamps to readable dates and dates to Unix timestamps in seconds or milliseconds. Free online timestamp converter.",
  alternates: {
    canonical: "/tools/unix-timestamp-converter",
  },
};

export default function UnixTimestampConverterPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B1020]">
        <UnixTimestampConverter />
      </main>
      <Footer />
    </>
  );
}
