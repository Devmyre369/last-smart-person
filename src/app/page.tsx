
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  Search,
  Play,
  X,
} from "lucide-react";

const categories = [
  "Technology",
  "Society",
  "Business",
  "Economics",
  "Science",
  "Perspectives",
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[var(--background)] text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#090909]/95 backdrop-blur-xl">
        <div className="container-editorial flex h-[76px] items-center justify-between gap-4">
          {/* Primary brand */}
          <Link
            href="/"
            aria-label="@lastsmartperson home"
            className="font-display text-xl font-black tracking-tighter sm:text-2xl"
          >
            @lastsmartperson<span className="text-accent">.</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-6 lg:flex">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/category/${category.toLowerCase()}`}
                className="text-xs font-semibold text-neutral-400 transition hover:text-accent"
              >
                {category}
              </Link>
            ))}
          </nav>

          {/* Navigation actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/search"
              aria-label="Search"
              className="text-neutral-300 transition hover:text-accent"
            >
              <Search size={19} />
            </Link>

            <Link
              href="/about"
              className="hidden border border-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:bg-white hover:text-black sm:block"
            >
              About
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="text-white transition hover:text-accent lg:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-[var(--border)] bg-[#090909] px-5 py-5 lg:hidden"
          >
            <div className="container-editorial grid grid-cols-2 gap-1 sm:grid-cols-3">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/category/${category.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-[var(--border)] px-2 py-4 text-sm font-semibold text-neutral-300 transition hover:text-accent"
                >
                  {category}
                </Link>
              ))}

              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[var(--border)] px-2 py-4 text-sm font-semibold text-neutral-300 transition hover:text-accent"
              >
                About
              </Link>
            </div>

            <div className="container-editorial mt-5">
              <span className="font-mono text-[10px] tracking-widest text-neutral-600">
                LSP / THINK BEYOND THE OBVIOUS
              </span>
            </div>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="container-editorial border-b border-[var(--border)] py-20 md:py-32">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <span className="section-label">
            @lastsmartperson / Independent Media
          </span>

          <span className="font-mono text-[10px] text-neutral-500">
            ISSUE NO. 001 / 2026
          </span>
        </div>

        <h1 className="font-display max-w-7xl text-[clamp(3.5rem,10vw,10rem)] font-black uppercase leading-[0.82] tracking-[-0.075em]">
          THINK
          <br />
          BEYOND
          <br />
          <span className="text-accent">THE OBVIOUS.</span>
        </h1>

        <div className="mt-16 flex flex-col justify-between gap-8 border-t border-[var(--border)] pt-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-lg leading-relaxed text-neutral-300 md:text-xl">
              Technology, society, business, science and the ideas shaping
              tomorrow. We explore what matters, question what is accepted and
              investigate what comes next.
            </p>

            <p className="mt-5 font-mono text-xs tracking-widest text-neutral-500">
              LSP — LAST SMART PERSON
            </p>
          </div>

          <Link
            href="#latest"
            className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wider transition hover:text-accent"
          >
            Explore the publication
            <ArrowDown size={17} />
          </Link>
        </div>
      </section>

      {/* Featured story */}
      <section id="latest" className="container-editorial py-20 md:py-28">
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
            The Lead Story<span className="text-accent">.</span>
          </h2>

          <span className="section-label">01 / Featured</span>
        </div>

        <Link
          href="/articles/the-generation-thats-running-out-of-time"
          className="group grid gap-10 md:grid-cols-12"
        >
          <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-[#171717] md:col-span-7 md:min-h-[480px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,#333333,transparent_55%)]" />

            <span className="relative font-display text-[clamp(5rem,14vw,12rem)] font-black tracking-[-0.1em] text-white/10">
              24/7
            </span>

            <span className="absolute bottom-6 left-6 section-label">
              @LASTSMARTPERSON / COVER STORY
            </span>

            <span className="absolute right-6 top-6 font-mono text-xs text-neutral-600">
              001
            </span>
          </div>

          <div className="flex flex-col justify-center md:col-span-5">
            <span className="section-label mb-6">
              Society / Generation Z
            </span>

            <h3 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight transition group-hover:text-accent md:text-6xl">
              The Generation That&apos;s Running Out of Time.
            </h3>

            <p className="mt-7 text-base leading-relaxed text-neutral-400">
              A generation connected to everything, competing with everyone
              and somehow feeling behind. Are we witnessing ambition evolve
              or a generation running out of time?
            </p>

            <div className="mt-10 flex items-center justify-between border-t border-[var(--border)] pt-5">
              <span className="font-mono text-xs text-neutral-500">
                8 MIN READ / FEATURE
              </span>

              <ArrowUpRight className="transition group-hover:text-accent" />
            </div>
          </div>
        </Link>
      </section>

      {/* Editorial categories */}
      <section className="border-y border-[var(--border)] bg-[#101010] py-20">
        <div className="container-editorial">
          <span className="section-label">Explore our coverage</span>

          <h2 className="font-display mt-5 text-4xl font-black uppercase tracking-tight md:text-6xl">
            Ideas without <span className="text-accent">boundaries.</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 border-l border-t border-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Link
                key={category}
                id={category.toLowerCase()}
                href={`/category/${category.toLowerCase()}`}
                className="group flex min-h-36 items-center justify-between border-b border-r border-[var(--border)] p-7 transition hover:bg-[#1a1a1a] md:p-9"
              >
                <div>
                  <span className="font-mono text-xs text-neutral-600">
                    0{index + 1}
                  </span>

                  <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight group-hover:text-accent">
                    {category}
                  </h3>
                </div>

                <ArrowUpRight className="text-neutral-500 transition group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Media */}
      <section className="container-editorial py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <span className="section-label">Beyond the written word</span>

            <h2 className="font-display mt-6 text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl">
              Watch.
              <br />
              Listen.
              <br />
              <span className="text-accent">Question.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-end gap-5">
            <p className="max-w-lg text-lg leading-relaxed text-neutral-400">
              Ideas deserve more than one format. Explore our video essays,
              conversations and independent podcast episodes.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/watch"
                className="inline-flex items-center gap-3 bg-accent px-6 py-4 text-xs font-black uppercase tracking-wider text-black transition hover:bg-white"
              >
                <Play size={17} />
                Watch @lastsmartperson
              </Link>

              <Link
                href="/listen"
                className="border border-white px-6 py-4 text-xs font-black uppercase tracking-wider transition hover:bg-white hover:text-black"
              >
                Listen to LSP
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)]">
        <div className="container-editorial flex flex-col justify-between gap-8 py-10 sm:flex-row sm:items-center">
          <div>
            <span className="font-display text-xl font-black tracking-tight">
              @lastsmartperson<span className="text-accent">.</span>
            </span>

            <p className="mt-2 font-mono text-[10px] tracking-widest text-neutral-500">
              LSP / THINK BEYOND THE OBVIOUS
            </p>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            <Link href="/about" className="transition hover:text-white">
              About
            </Link>

            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>

            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>

            <Link href="/terms" className="transition hover:text-white">
              Terms
            </Link>
          </div>

          <span className="font-mono text-[10px] text-neutral-600">
            © 2026 THE LAST SMART PERSON
          </span>
        </div>
      </footer>
    </main>
  );
}
