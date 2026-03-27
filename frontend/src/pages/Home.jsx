import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <section className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-16 pt-20 text-center sm:px-6 lg:px-8 lg:pb-24 lg:pt-28">
        <span className="mb-4 inline-flex items-center rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-fuchsia-300">
          PlayStation Gaming Hub
        </span>

        <h1 className="max-w-4xl text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
          Trusted PlayStation Slot Sellers Since 2017
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base md:text-lg">
          Buy premium PlayStation titles with confidence through our transparent, slot-wise access model trusted by gamers for years.
        </p>

        <div className="mt-8">
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-xl border border-fuchsia-300/60 bg-gradient-to-r from-fuchsia-500 to-violet-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(217,70,239,0.45)] transition duration-300 hover:scale-[1.02] hover:from-fuchsia-400 hover:to-violet-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-300/70 focus:ring-offset-2 focus:ring-offset-neutral-950"
          >
            Shop Now
          </Link>
        </div>
      </section>

      <section className="relative mx-auto mb-16 max-w-7xl px-4 sm:px-6 lg:mb-24 lg:px-8">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 backdrop-blur md:p-8 lg:p-10">
          <h2 className="text-xl font-bold text-white sm:text-2xl">Why Gamers Trust Us</h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
            Since 2017, we have helped thousands of PlayStation players access top games with reliable support and clear purchase terms.
            Our slot-wise system offers flexible options for different budgets and play styles, so you always know what you are buying.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
              <h3 className="text-sm font-semibold text-fuchsia-300">Established Since 2017</h3>
              <p className="mt-2 text-sm text-neutral-400">Years of proven service in PlayStation game slot sales.</p>
            </article>
            <article className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
              <h3 className="text-sm font-semibold text-fuchsia-300">Transparent Slot System</h3>
              <p className="mt-2 text-sm text-neutral-400">Primary, Secondary, Offline, and Rent options are clearly explained.</p>
            </article>
            <article className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:col-span-2 lg:col-span-1">
              <h3 className="text-sm font-semibold text-fuchsia-300">Responsive Human Support</h3>
              <p className="mt-2 text-sm text-neutral-400">Fast guidance before and after purchase to keep your experience safe.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
