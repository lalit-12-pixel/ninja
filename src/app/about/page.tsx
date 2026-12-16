
import type { Metadata } from "next";
import Link from "next/link";
import { Code2, ShieldCheck, Zap } from "lucide-react";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";

export const metadata: Metadata = {
  title: "About Us | DevKitHub",
  description:
    "Learn about DevKitHub, a collection of free, simple, and useful online developer tools.",
  alternates: { canonical: "/about" },
};

const features = [
  {
    icon: Zap,
    title: "Fast and Simple",
    description:
      "Use practical developer tools without unnecessary steps or complicated setup.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy Focused",
    description:
      "Our tools are designed to process your input directly in your browser wherever possible.",
  },
  {
    icon: Code2,
    title: "Built for Developers",
    description:
      "From JSON formatting to encoding and debugging, DevKitHub helps simplify everyday development tasks.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B1020] px-6 pb-20 pt-32 text-white">
        <section className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="mb-4 font-semibold text-[#A78BFA]">ABOUT DEVKITHUB</p>
            <h1 className="text-4xl font-bold md:text-5xl">
              Tools that make development easier.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#94A3B8]">
              DevKitHub is a collection of free online tools built to help
              developers, students, and technology enthusiasts work more
              efficiently.
            </p>
          </div>

          <div className="mt-16 space-y-6">
            <section>
              <h2 className="text-2xl font-semibold">Our Mission</h2>
              <p className="mt-3 leading-8 text-[#94A3B8]">
                Our mission is to make everyday development tasks faster,
                simpler, and more accessible. We bring commonly used utilities
                together in one place so you can focus more on building and
                less on repetitive tasks.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">What We Offer</h2>
              <p className="mt-3 leading-8 text-[#94A3B8]">
                DevKitHub offers tools for formatting and validating JSON,
                converting data, encoding and decoding text, inspecting JWTs,
                generating hashes, testing regular expressions, and more.
                We aim to keep improving the collection with useful tools
                based on developer needs.
              </p>
            </section>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-white/10 bg-[#151C32] p-6"
                >
                  <Icon className="mb-4 text-[#A78BFA]" size={28} />
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#94A3B8]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-xl border border-purple-500/20 bg-[#151C32] p-8 text-center">
            <h2 className="text-2xl font-semibold">Have an idea or suggestion?</h2>
            <p className="mt-3 text-[#94A3B8]">
              We would love to hear how we can make DevKitHub more useful.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white transition hover:bg-[#7C3AED]"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
