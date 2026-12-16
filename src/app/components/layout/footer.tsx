
import Link from "next/link";
import { Code2, Github, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#090E1B] px-5 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600">
                <Code2 size={21} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                DevKit<span className="text-violet-400">Hub</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              Your everyday developer toolkit. Free, simple and
              powerful utilities to help developers work smarter.
            </p>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="mt-5 inline-flex text-slate-400 transition hover:text-white"
            >
              <Github size={21} />
            </a>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Explore</h3>
            <div className="flex flex-col gap-3 text-sm text-slate-400">
              <Link href="/tools" className="hover:text-violet-400">All Tools</Link>
             
              <Link href="/about" className="hover:text-violet-400">About Us</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Information</h3>
            <div className="flex flex-col gap-3 text-sm text-slate-400">
              <Link href="/contact" className="hover:text-violet-400">Contact</Link>
              <Link href="/privacy-policy" className="hover:text-violet-400">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-violet-400">Terms of Service</Link>
            </div>
          </div>

        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center text-xs text-slate-500 sm:flex-row">
         <p>© 2026 DevKitHub. All rights reserved.</p>

          <p className="flex items-center gap-1">
            Built for developers with <Heart size={13} className="fill-violet-500 text-violet-500" />
          </p>
        </div>

      </div>
    </footer>
  );
}
