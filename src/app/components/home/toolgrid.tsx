
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { tools, categories } from "@/app/data/tools";

const iconColors: Record<string, string> = {
  violet: "bg-violet-500/15 text-violet-400",
  blue: "bg-blue-500/15 text-blue-400",
  cyan: "bg-cyan-500/15 text-cyan-400",
  green: "bg-emerald-500/15 text-emerald-400",
  orange: "bg-orange-500/15 text-orange-400",
  pink: "bg-pink-500/15 text-pink-400",
};

export default function ToolGrid() {
  const [activeCategory, setActiveCategory] = useState("All Tools");
  const [search, setSearch] = useState("");

  const filteredTools = tools.filter((tool) => {
    const matchesCategory =
      activeCategory === "All Tools" ||
      tool.category === activeCategory;

    const matchesSearch =
      `${tool.name} ${tool.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="tools" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">

      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">
            Explore our collection
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Everything you need
          </h2>
          <p className="mt-3 text-slate-400">
            Simple tools to make your development workflow easier.
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a tool..."
            className="w-full rounded-xl border border-white/10 bg-[#151C32] py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-violet-500"
          />
        </div>
      </div>

      <div className="mb-9 flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`shrink-0 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              activeCategory === category
                ? "bg-violet-600 text-white"
                : "border border-white/10 bg-[#151C32] text-slate-400 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredTools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              href={`/tools/${tool.slug}`}
              key={tool.slug}
              className="group rounded-2xl border border-white/[0.08] bg-[#11182B] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-[#171F36]"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconColors[tool.color]}`}>
                  <Icon size={23} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-slate-600 transition group-hover:text-violet-400"
                />
              </div>

              <div className="mb-2 flex items-center gap-2">
                <h3 className="font-semibold text-white">
                  {tool.name}
                </h3>

                {tool.popular && (
                  <span className="rounded-full bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-400">
                    Popular
                  </span>
                )}
              </div>

              <p className="min-h-12 text-sm leading-6 text-slate-400">
                {tool.description}
              </p>

              <div className="mt-5 text-xs font-medium text-slate-500">
                {tool.category}
              </div>
            </Link>
          );
        })}
      </div>

      {filteredTools.length === 0 && (
        <p className="py-12 text-center text-slate-400">
          No tools found. Try another search.
        </p>
      )}

      <div className="mt-10 text-center text-sm text-slate-500">
        Showing {filteredTools.length} of {tools.length} tools
      </div>
    </section>
  );
}
