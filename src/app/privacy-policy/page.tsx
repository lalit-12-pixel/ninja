
import type { Metadata } from "next";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
export const metadata: Metadata = {
  title: "Privacy Policy | DevKitHub",
  description:
    "Read the DevKitHub Privacy Policy to understand how information is handled when you use our website and developer tools.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B1020] px-6 pb-20 pt-32 text-white">
        <article className="mx-auto max-w-4xl">
          <p className="mb-4 font-semibold text-[#A78BFA]">LEGAL</p>
          <h1 className="text-4xl font-bold md:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-[#94A3B8]">
            Last updated: December 16, 2026
          </p>

          <div className="mt-10 space-y-9 leading-8 text-[#94A3B8]">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                1. Introduction
              </h2>
              <p>
                Welcome to DevKitHub. We respect your privacy and aim to be
                transparent about how information is handled when you visit
                and use our website. This Privacy Policy explains our current
                practices regarding information and data.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                2. Information You Provide to Our Tools
              </h2>
              <p>
                Our developer tools are designed to process input directly
                within your browser wherever possible. For these tools, the
                text or data you enter is processed locally and is not
                intentionally uploaded to a DevKitHub application server.
              </p>
              <p className="mt-3">
                Avoid entering passwords, private keys, confidential business
                information, or other sensitive data into online tools unless
                you understand the risks of the environment you are using.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                3. Automatically Collected Information
              </h2>
              <p>
                Our website hosting provider and infrastructure may process
                technical information needed to deliver and protect the
                website. Depending on the hosting configuration, this may
                include IP addresses, browser information, device information,
                requested pages, and server logs.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                4. Cookies and Similar Technologies
              </h2>
              <p>
                DevKitHub may use cookies or similar technologies when
                required for website functionality or if third-party services
                are introduced. Any future analytics or advertising services
                may use their own cookies or identifiers, subject to their
                policies and applicable consent requirements.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                5. Third-Party Services
              </h2>
              <p>
                Our website may rely on third-party services for hosting,
                security, analytics, or advertising. Those providers may
                process information under their own privacy policies. We
                encourage you to review the policies of services you interact
                with.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                6. Advertising
              </h2>
              <p>
                If advertising services such as Google AdSense are enabled,
                third-party advertising providers may use cookies or similar
                technologies to serve and measure advertisements. This policy
                should be updated with the relevant provider details and
                applicable consent choices before advertising is activated.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                7. Data Security
              </h2>
              <p>
                We take reasonable steps to maintain the security of our
                website. However, no website or method of internet transmission
                can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                8. Children's Privacy
              </h2>
              <p>
                DevKitHub is a general-purpose developer tools website and is
                not intended to knowingly collect personal information from
                children. If you believe a child has provided personal
                information to us, please contact us.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                9. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy as our website and services
                change. Updates will be published on this page with a revised
                date.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-white">
                10. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy or our privacy
                practices, please contact us through our{" "}
                <a
                  href="/contact"
                  className="text-[#A78BFA] hover:underline"
                >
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
