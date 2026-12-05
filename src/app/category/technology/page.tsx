
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Binary,
  BrainCircuit,
  CircuitBoard,
  Code2,
  Cpu,
  Network,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Explore computing, artificial intelligence, semiconductors, software and the technologies shaping our future.",
};

const topics = [
  {
    number: "01",
    title: "Computing",
    description: "How machines represent, process and understand information.",
    icon: Cpu,
  },
  {
    number: "02",
    title: "Artificial Intelligence",
    description: "The systems learning patterns, reasoning and generating ideas.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Semiconductors",
    description: "The microscopic engineering powering the digital world.",
    icon: CircuitBoard,
  },
  {
    number: "04",
    title: "Software",
    description: "The instructions and architectures behind modern computing.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Networks",
    description: "How devices connect and information travels across the world.",
    icon: Network,
  },
  {
    number: "06",
    title: "Digital Foundations",
    description: "Binary, data structures, algorithms and computational logic.",
    icon: Binary,
  },
];

const upcomingStories = [
  {
    number: "002",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "What Actually Happens When an AI Thinks?",
    description:
      "Inside neural networks, parameters, tokens and the mathematics behind modern AI.",
    status: "COMING NEXT",
  },
  {
    number: "003",
    category: "SEMICONDUCTORS",
    title: "How a Chip Is Actually Made",
    description:
      "From silicon wafers and transistors to the processors inside our devices.",
    status: "IN DEVELOPMENT",
  },
  {
    number: "004",
    category: "COMPUTING",
    title: "The Architecture Behind Every Computer",
    description:
      "Understanding processors, memory, instructions and the systems working together.",
    status: "IN DEVELOPMENT",
  },
];

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#090909]/95 backdrop-blur-xl">
        <div className="container-editorial flex h-[76px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="@lastsmartperson home"
            className="font-display text-xl font-black tracking-tighter sm:text-2xl"
          >
            @lastsmartperson<span className="text-accent">.</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/"
              className="text-xs font-semibold text-neutral-400 transition hover:text-accent"
            >
              Home
            </Link>
            <Link
              href="/category/technology"
              className="text-xs font-semibold text-accent"
            >
              Technology
            </Link>
            <Link
              href="/about"
              className="text-xs font-semibold text-neutral-400 transition hover:text-accent"
            >
              About
            </Link>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300 transition hover:text-accent"
          >
            Back to home <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      {/* Category introduction */}
      <section className="container-editorial border-b border-[var(--border)] py-20 md:py-28">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <span className="section-label">
            LSP / 01 — Technology
          </span>
          <span className="font-mono text-[10px] tracking-widest text-neutral-500">
            UNDERSTANDING THE SYSTEMS THAT SHAPE TOMORROW
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(4rem,11vw,10rem)] font-black uppercase leading-[0.8] tracking-[-0.075em]">
              UNDER
              <br />
              STAND
              <br />
              <span className="text-accent">TECH.</span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="text-lg leading-relaxed text-neutral-300 md:text-xl">
              Technology is more than the devices we use. It is the science,
              engineering and ideas that make our modern world possible.
            </p>

            <p className="mt-5 text-sm leading-relaxed text-neutral-500">
              We go beneath the surface to understand how things actually
              work — from the smallest transistor to the largest intelligent
              systems.
            </p>

            <a
              href="#featured"
              className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest transition hover:text-accent"
            >
              Explore the stories <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-3 border-y border-[var(--border)] py-6">
          <div>
            <span className="font-mono text-[10px] text-neutral-600">
              DOMAIN
            </span>
            <p className="mt-2 text-sm font-semibold">Technology</p>
          </div>
          <div className="border-x border-[var(--border)] px-5">
            <span className="font-mono text-[10px] text-neutral-600">
              APPROACH
            </span>
            <p className="mt-2 text-sm font-semibold">Understand deeply</p>
          </div>
          <div className="pl-5">
            <span className="font-mono text-[10px] text-neutral-600">
              FORMAT
            </span>
            <p className="mt-2 text-sm font-semibold">Research & Ideas</p>
          </div>
        </div>
      </section>

      {/* Featured investigation */}
      <section
        id="featured"
        className="container-editorial py-20 md:py-28"
      >
        <div className="mb-10 flex items-center justify-between gap-4">
          <div>
            <span className="section-label">Technology / Feature 001</span>
            <h2 className="font-display mt-4 text-3xl font-black uppercase tracking-tight md:text-4xl">
              Start with the fundamentals.
            </h2>
          </div>

          <span className="hidden font-mono text-xs text-neutral-600 sm:block">
            THE BIG QUESTION / 001
          </span>
        </div>

        <Link
          href="/articles/how-computers-understand-information"
          className="group grid overflow-hidden border border-[var(--border)] transition hover:border-[#555] lg:grid-cols-12"
        >
          {/* Abstract cover */}
          <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden bg-[#101410] lg:col-span-7 lg:min-h-[540px]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(213,255,63,0.13),transparent_60%)]" />

            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:42px_42px]" />

            <div className="relative flex flex-col items-center">
              <Binary
                size={70}
                strokeWidth={1}
                className="mb-5 text-accent/80"
              />
              <span className="font-mono text-[clamp(2rem,6vw,5rem)] font-bold tracking-[0.18em] text-white/90">
                0101
              </span>
              <span className="mt-3 font-mono text-xs tracking-[0.5em] text-accent">
                1010 0011
              </span>
            </div>

            <span className="absolute bottom-6 left-6 section-label">
              LSP / EXPLAINED
            </span>

            <span className="absolute right-6 top-6 font-mono text-xs text-neutral-500">
              001
            </span>
          </div>

          {/* Story information */}
          <div className="flex flex-col justify-center p-7 md:p-12 lg:col-span-5">
            <span className="section-label">
              COMPUTING / DIGITAL FOUNDATIONS
            </span>

            <h3 className="font-display mt-7 text-4xl font-black uppercase leading-[0.95] tracking-tight transition group-hover:text-accent md:text-5xl">
              How Computers Actually Understand Information.
            </h3>

            <p className="mt-7 text-base leading-relaxed text-neutral-400">
              Computers do not read words, recognize images or understand
              instructions the way humans do. At their foundation, they
              operate using electrical states, binary representations and
              carefully designed logical operations.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              So how does a collection of 0s and 1s become everything from a
              photograph to an operating system?
            </p>

            <div className="mt-10 flex items-center justify-between border-t border-[var(--border)] pt-6">
              <span className="font-mono text-[10px] tracking-wider text-neutral-500">
                FEATURED INVESTIGATION
              </span>
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition group-hover:text-accent">
                Read the story <ArrowUpRight size={17} />
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Topics */}
      <section className="border-y border-[var(--border)] bg-[#101010] py-20 md:py-28">
        <div className="container-editorial">
          <span className="section-label">The technology landscape</span>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
              Explore the <span className="text-accent">foundations.</span>
            </h2>

            <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
              Every technology has a story. Start with the principles and
              follow the ideas wherever they lead.
            </p>
          </div>

          <div className="mt-14 grid border-l border-t border-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.number}
                  className="group flex min-h-[230px] flex-col justify-between border-b border-r border-[var(--border)] p-7 transition hover:bg-[#191919] md:p-9"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-neutral-600">
                      {topic.number}
                    </span>
                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      className="text-neutral-500 transition group-hover:text-accent"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight transition group-hover:text-accent">
                      {topic.title}
                    </h3>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
                      {topic.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming editorial coverage */}
      <section className="container-editorial py-20 md:py-28">
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-7 sm:flex-row sm:items-end">
          <div>
            <span className="section-label">The editorial pipeline</span>
            <h2 className="font-display mt-4 text-4xl font-black uppercase tracking-tight md:text-5xl">
              What comes next<span className="text-accent">.</span>
            </h2>
          </div>

          <span className="font-mono text-[10px] tracking-widest text-neutral-600">
            IDEAS IN PROGRESS / 2026
          </span>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {upcomingStories.map((story) => (
            <article
              key={story.number}
              className="grid gap-5 py-9 md:grid-cols-12 md:items-center"
            >
              <div className="font-mono text-xs text-neutral-600 md:col-span-1">
                {story.number}
              </div>

              <div className="md:col-span-7">
                <span className="font-mono text-[10px] tracking-widest text-accent">
                  {story.category}
                </span>
                <h3 className="font-display mt-3 text-2xl font-bold uppercase tracking-tight md:text-3xl">
                  {story.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-500">
                  {story.description}
                </p>
              </div>

              <div className="flex items-center gap-3 md:col-span-4 md:justify-end">
                <span className="border border-[var(--border)] px-3 py-2 font-mono text-[9px] tracking-widest text-neutral-500">
                  {story.status}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial statement */}
      <section className="border-y border-[var(--border)] bg-[#101010] py-20">
        <div className="container-editorial">
          <span className="section-label">Our approach</span>

          <h2 className="font-display mt-7 max-w-5xl text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
            Don't just use technology.
            <span className="text-accent"> Understand it.</span>
          </h2>

          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-7 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-relaxed text-neutral-400">
              We believe the ability to understand how things work is more
              valuable than simply knowing how to use them. That is where
              curiosity becomes knowledge.
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition hover:text-accent"
            >
              Discover @lastsmartperson
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)]">
        <div className="container-editorial flex flex-col justify-between gap-8 py-10 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/"
              className="font-display text-xl font-black tracking-tight"
            >
              @lastsmartperson<span className="text-accent">.</span>
            </Link>

            <p className="mt-2 font-mono text-[10px] tracking-widest text-neutral-500">
              LSP / THINK BEYOND THE OBVIOUS
            </p>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link
              href="/category/technology"
              className="transition hover:text-white"
            >
              Technology
            </Link>
            <Link href="/about" className="transition hover:text-white">
              About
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
