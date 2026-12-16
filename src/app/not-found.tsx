
import Link from "next/link";
import { Home, ArrowLeft, Search, Code2 } from "lucide-react";
import Navbar from "./components/layout/navbar";
import Footer from "./components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-[75vh] items-center justify-center bg-[#0B1020] px-6 py-24 text-white">
        <div className="mx-auto w-full max-w-2xl text-center">

          {/* Icon */}
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10">
            <Code2 size={38} className="text-[#A78BFA]" />
          </div>

          {/* 404 */}
          <h1 className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-8xl font-extrabold tracking-tight text-transparent md:text-9xl">
            404
          </h1>

          <h2 className="mt-6 text-3xl font-bold md:text-4xl">
            Oops! Page Not Found
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-[#94A3B8]">
            Looks like you've entered an invalid URL or the page you're
            looking for doesn't exist. Let's get you back on track.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-7 py-3 font-semibold text-white transition hover:bg-[#7C3AED] sm:w-auto"
            >
              <Home size={18} />
              Back to Home
            </Link>

            <Link
              href="/tools"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#151C32] px-7 py-3 font-semibold text-white transition hover:border-purple-500/50 hover:bg-[#1C2540] sm:w-auto"
            >
              <Search size={18} />
              Explore Tools
            </Link>

          </div>

          <div className="mt-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#94A3B8] transition hover:text-[#A78BFA]"
            >
              <ArrowLeft size={16} />
              Return to DevKitHub
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
