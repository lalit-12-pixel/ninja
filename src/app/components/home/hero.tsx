
"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import { tools } from "@/app/data/tools";

export default function Hero() {
  const [query, setQuery] = useState("");

  const results = query.trim()
    ? tools.filter((tool) =>
        `${tool.name} ${tool.description} ${tool.category}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
    : [];

  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-24 lg:pb-28 lg:pt-32">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />

      <div className="mx-auto max-w-4xl text-center">

        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          <Sparkles size={15} />
          Your everyday developer toolkit
        </div>

        <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
          Developer tools,
          <br />
          <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
            made simple.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
          Powerful, free and easy-to-use online tools for developers.
          Format, convert, validate and build faster — all in one place.
        </p>

        <div className="relative mx-auto mt-10 max-w-2xl">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#151C32] p-2 shadow-2xl shadow-black/20 focus-within:border-violet-500/60">
            <Search className="ml-3 shrink-0 text-slate-400" size={21} />

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search developer tools..."
              className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500 sm:text-base"
            />

            <span className="hidden rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-500 sm:block">
              12 Tools
            </span>
          </div>

          {query.trim() && (
            <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#151C32] text-left shadow-2xl">
              {results.length ? results.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  onClick={() => setQuery("")}
                  className="flex items-center justify-between border-b border-white/5 px-5 py-4 text-sm text-slate-200 transition hover:bg-violet-500/10"
                >
                  {tool.name}
                  <ArrowRight size={16} className="text-violet-400" />
                </Link>
              )) : (
                <p className="px-5 py-4 text-sm text-slate-400">
                  No tools found. Try another search.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm">
          <span className="text-slate-500">Popular:</span>
          {["JSON Formatter", "Base64", "JWT Decoder", "Regex Tester"].map(
            (item) => (
              <button
                key={item}
                onClick={() => setQuery(item)}
                className="text-slate-300 transition hover:text-violet-400"
              >
                {item}
              </button>
            )
          )}
        </div>

      </div>
    </section>
  );
}
