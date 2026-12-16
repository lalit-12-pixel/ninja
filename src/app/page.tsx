
import Navbar from "./components/layout/navbar";
import Footer from "./components/layout/footer";
import Hero from "./components/home/hero";
import ToolGrid from "./components/layout/ToolGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1020]">
      <Navbar />

      <Hero />

      <ToolGrid />

      <section className="px-5 pb-24 lg:px-8">
        
      </section>

      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 via-[#151C32] to-[#11182B] p-8 text-center sm:p-14">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Build faster. Work smarter.
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            Spend less time on repetitive development tasks
            and more time building great products.
          </p>

          <a
            href="/tools"
            className="mt-8 inline-flex items-center rounded-xl bg-violet-600 px-6 py-3 font-medium text-white transition hover:bg-violet-500"
          >
            Explore all tools
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
