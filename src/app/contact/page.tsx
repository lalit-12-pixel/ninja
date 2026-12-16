
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquare } from "lucide-react";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";

export const metadata: Metadata = {
  title: "Contact Us | DevKitHub",
  description:
    "Contact the DevKitHub team for questions, feedback, suggestions, and support.",
  alternates: { canonical: "/contact" },
};

const CONTACT_EMAIL = "support@devkithub.com";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B1020] px-6 pb-20 pt-32 text-white">
        <section className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="mb-4 font-semibold text-[#A78BFA]">GET IN TOUCH</p>
            <h1 className="text-4xl font-bold md:text-5xl">Contact Us</h1>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#94A3B8]">
              Have a question, found a problem, or want to suggest a new tool?
              We'd be happy to hear from you.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-[#151C32] p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-[#A78BFA]">
              <Mail size={28} />
            </div>

            <h2 className="mt-6 text-center text-2xl font-semibold">
              Email Support
            </h2>
            <p className="mt-3 text-center leading-7 text-[#94A3B8]">
              Send us an email for general questions, technical issues,
              feedback, or business enquiries.
            </p>

            <div className="mt-7 text-center">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=DevKitHub%20Enquiry`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white transition hover:bg-[#7C3AED]"
              >
                <MessageSquare size={18} />
                Send an Email
              </a>
            </div>

            <p className="mt-5 text-center text-sm text-[#94A3B8]">
              {CONTACT_EMAIL}
            </p>
          </div>

          <p className="mt-8 text-center text-sm text-[#94A3B8]">
            Looking for information about how we handle data? Read our{" "}
            <Link href="/privacy-policy" className="text-[#A78BFA] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
