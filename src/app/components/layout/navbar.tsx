import Link from "next/link";
import { Code2, Github, Menu } from "lucide-react";
import Image from "next/image";
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1020]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/icon.svg" alt="Logo" width={30} height={30} />

          <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Ninja
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex"></div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/lalit-12-pixel/ninja"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden text-slate-400 transition hover:text-white sm:block"
          >
            <Github size={20} />
          </a>

          <Link
            href="/tools"
            className="hidden rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-500 sm:block"
          >
            Explore Tools
          </Link>

          <button
            aria-label="Open navigation"
            className="text-slate-300 md:hidden"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>
    </header>
  );
}
