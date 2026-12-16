
import type { Metadata } from "next";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";

export const metadata: Metadata = {
  title: "Terms of Service | DevKitHub",
  description:
    "Read the terms and conditions for using DevKitHub online developer tools.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B1020] px-6 pb-20 pt-32 text-white">
        <article className="mx-auto max-w-4xl">
          <p className="mb-4 font-semibold text-[#A78BFA]">LEGAL</p>
          <h1 className="text-4xl font-bold md:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-[#94A3B8]">
            Last updated: December 16, 2026
          </p>

          <div className="mt-10 space-y-9 leading-8 text-[#94A3B8]">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using DevKitHub, you agree to these Terms of
                Service. If you do not agree with these terms, please do not
                use the website.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                2. Description of Services
              </h2>
              <p>
                DevKitHub provides online developer utilities, including tools
                for JSON processing, encoding and decoding, hashing, regular
                expressions, timestamp conversion, and other development
                tasks. Features may be added, changed, or discontinued over
                time.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                3. Acceptable Use
              </h2>
              <p>You agree not to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Use the website for unlawful activities.</li>
                <li>Attempt to disrupt or compromise website security.</li>
                <li>Abuse, overload, or interfere with website services.</li>
                <li>Use the website to distribute malicious content.</li>
                <li>Attempt unauthorized access to systems or data.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                4. Your Responsibility
              </h2>
              <p>
                You are responsible for the information and data you enter
                into our tools and for verifying the results before using
                them. Do not use these tools as a substitute for security
                verification, professional review, or critical production
                testing.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                5. No Warranty
              </h2>
              <p>
                DevKitHub is provided on an "as is" and "as available" basis.
                We aim to make our tools useful and reliable, but we do not
                guarantee that every tool will always be available, accurate,
                error-free, or suitable for every purpose.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                6. Limitation of Liability
              </h2>
              <p>
                To the extent permitted by applicable law, DevKitHub and its
                operators will not be liable for indirect, incidental, or
                consequential losses arising from the use of, or inability
                to use, the website or its tools.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                7. Intellectual Property
              </h2>
              <p>
                The website's branding, design, original content, and
                components are protected by applicable intellectual property
                laws. You may use the tools for lawful personal or commercial
                purposes, subject to these terms.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                8. Third-Party Services and Links
              </h2>
              <p>
                DevKitHub may contain links to third-party websites or
                services. We do not control and are not responsible for their
                content, availability, or policies.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                9. Changes to These Terms
              </h2>
              <p>
                We may update these Terms of Service when necessary. Updated
                terms will be published on this page with a revised date.
                Continued use of the website after changes take effect is
                subject to the updated terms.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                10. Governing Law
              </h2>
              <p>
                These terms are subject to applicable laws of India. Any
                disputes will be handled by courts of competent jurisdiction,
                subject to applicable law.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                11. Contact
              </h2>
              <p>
                For questions about these terms, please visit our{" "}
                <a href="/contact" className="text-[#A78BFA] hover:underline">
                  Contact Us
                </a>{" "}
                page.
              </p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
