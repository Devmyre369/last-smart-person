
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Lightbulb,
  Mic2,
  Terminal,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Dev Kumar, founder and host of @lastsmartperson. Discover the ideas, curiosity and philosophy behind The Last Smart Person.",
  openGraph: {
    title: "About | @lastsmartperson",
    description:
      "Meet the founder and host behind The Last Smart Person.",
  },
};

const interests = [
  {
    number: "01",
    title: "Technology & AI",
    description:
      "Artificial intelligence, emerging technologies, software, engineering and the systems transforming how we live.",
    icon: Cpu,
  },
  {
    number: "02",
    title: "Business & Economics",
    description:
      "Companies, markets, business models, economic forces and the decisions shaping industries.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Science & Innovation",
    description:
      "Scientific breakthroughs, research, ambitious experiments and ideas that challenge existing boundaries.",
    icon: BookOpen,
  },
  {
    number: "04",
    title: "Society & Human Behaviour",
    description:
      "Generations, culture, psychology, digital life and the consequences of living in a rapidly changing world.",
    icon: Mic2,
  },
];

const credentials = [
  {
    value: "2,000+",
    label: "Problems solved",
    detail: "Across competitive programming and coding platforms",
  },
  {
    value: "1500",
    label: "Contest rating",
    detail: "Competitive programming milestone",
  },
  {
    value: "1st",
    label: "Hackathon achievement",
    detail: "GFG CatalystHack — Team Maverick Coders",
  },
  {
    value: "2029",
    label: "Expected graduation",
    detail: "B.Tech Computer Science & Engineering (AI & ML)",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#292929] bg-[#090909]/95 backdrop-blur-xl">
        <div className="container-editorial flex h-[76px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="@lastsmartperson home"
            className="font-display text-xl font-black tracking-tighter sm:text-2xl"
          >
            @lastsmartperson<span className="text-[#D5FF3F]">.</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-xs font-semibold text-neutral-400 transition hover:text-white">
              Home
            </Link>
            <Link href="/#latest" className="text-xs font-semibold text-neutral-400 transition hover:text-white">
              Stories
            </Link>
            <Link href="/watch" className="text-xs font-semibold text-neutral-400 transition hover:text-white">
              Watch
            </Link>
            <Link href="/listen" className="text-xs font-semibold text-neutral-400 transition hover:text-white">
              Listen
            </Link>
          </nav>

          <Link
            href="/contact"
            className="border border-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider transition hover:bg-white hover:text-black sm:px-5 sm:text-xs"
          >
            Get in touch
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="container-editorial border-b border-[#292929] pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D5FF3F]">
            Behind the publication
          </span>
          <span className="font-mono text-[10px] text-neutral-600">
            THE PERSON / THE PURPOSE / THE PERSPECTIVE
          </span>
        </div>

        <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] font-black uppercase leading-[0.84] tracking-[-0.075em]">
          NOT HERE
          <br />
          TO FOLLOW.
          <br />
          <span className="text-[#D5FF3F]">HERE TO</span>
          <br />
          QUESTION.
        </h1>

        <div className="mt-14 flex flex-col justify-between gap-8 border-t border-[#292929] pt-8 md:flex-row md:items-end">
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-300 md:text-2xl">
            An independent media initiative built around curiosity,
            critical thinking and the belief that the most interesting
            questions are often the ones nobody is asking.
          </p>

          <a
            href="#founder"
            className="inline-flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-widest transition hover:text-[#D5FF3F]"
          >
            Meet the founder
            <ArrowDown size={16} />
          </a>
        </div>
      </section>

      {/* Founder */}
      <section
        id="founder"
        className="container-editorial border-b border-[#292929] py-20 md:py-28"
      >
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <div className="relative flex aspect-[4/5] min-h-[350px] flex-col justify-between overflow-hidden border border-[#292929] bg-[#111111] p-7 sm:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,#292929,transparent_55%)]" />

              <div className="relative flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-widest text-[#D5FF3F]">
                  FOUNDER PROFILE
                </span>
                <span className="font-mono text-xs text-neutral-600">
                  001
                </span>
              </div>

              <div className="relative">
                <span className="font-display text-[clamp(7rem,18vw,13rem)] font-black leading-none tracking-[-0.12em] text-white/10">
                  DK
                </span>
              </div>

              <div className="relative border-t border-[#383838] pt-5">
                <p className="font-display text-2xl font-black uppercase">
                  Dev Kumar
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D5FF3F]">
                  Founder & Host
                </p>
                <p className="mt-3 text-xs text-neutral-500">
                  @lastsmartperson
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://github.com/Devmyre369"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex items-center gap-2 border border-[#292929] px-4 py-3 text-xs text-neutral-300 transition hover:border-[#D5FF3F] hover:text-[#D5FF3F]"
              >
                <Code2 size={16} />
                GitHub
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://www.linkedin.com/in/dev-kumar369"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex items-center gap-2 border border-[#292929] px-4 py-3 text-xs text-neutral-300 transition hover:border-[#D5FF3F] hover:text-[#D5FF3F]"
              >
                <BriefcaseBusiness size={16} />
                LinkedIn
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://codolio.com/profile/devmyre"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Codolio profile"
                className="flex items-center gap-2 border border-[#292929] px-4 py-3 text-xs text-neutral-300 transition hover:border-[#D5FF3F] hover:text-[#D5FF3F]"
              >
                <Code2 size={16} />
                Codolio
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-center md:col-span-7">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D5FF3F]">
              The person behind the platform
            </span>

            <h2 className="font-display mt-6 text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
              I&apos;m Dev.
              <br />
              <span className="text-neutral-500">I build. I explore.</span>
              <br />
              I question.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-[1.9] text-neutral-400">
              <p>
                I&apos;m Dev Kumar, a Computer Science and Engineering
                student specializing in Artificial Intelligence and Machine
                Learning, an aspiring technologist, competitive programmer
                and builder.
              </p>

              <p>
                My interests extend beyond writing code. I&apos;m fascinated
                by how technology changes industries, how businesses build
                lasting value, how scientific discoveries reshape our
                understanding and how ideas influence society.
              </p>

              <p>
                I spend my time learning, experimenting, solving problems,
                exploring emerging technologies and building things.
                Competitive programming and open-source contributions have
                been important parts of that journey.
              </p>

              <p>
                But I&apos;ve also become increasingly interested in
                something beyond implementation: understanding the bigger
                picture. Not just how something works, but why it exists,
                who it affects and what it could mean for the future.
              </p>

              <p className="font-semibold text-white">
                @lastsmartperson is where I bring those questions together.
              </p>
            </div>

            <div className="mt-10 border-l-2 border-[#D5FF3F] pl-5">
              <p className="font-display text-xl font-bold leading-relaxed text-white sm:text-2xl">
                Learn by doing. Think by questioning. Understand by exploring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Background and milestones */}
      <section className="border-b border-[#292929] bg-[#101010] py-20 md:py-24">
        <div className="container-editorial">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D5FF3F]">
            The journey so far
          </span>

          <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display text-4xl font-black uppercase tracking-tight md:text-6xl">
              Learning by building<span className="text-[#D5FF3F]">.</span>
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-neutral-500">
              A work in progress. Every project, problem and experiment
              contributes to a larger understanding.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 border-l border-t border-[#292929] sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((item) => (
              <div
                key={item.label}
                className="min-h-[190px] border-b border-r border-[#292929] p-7 md:p-8"
              >
                <p className="font-display text-4xl font-black tracking-tight text-[#D5FF3F] md:text-5xl">
                  {item.value}
                </p>
                <h3 className="mt-5 text-sm font-bold text-white">
                  {item.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="border border-[#292929] p-7 md:p-9">
              <div className="flex items-center gap-3 text-[#D5FF3F]">
                <Terminal size={19} />
                <span className="font-mono text-[10px] uppercase tracking-widest">
                  Engineering & Development
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-neutral-400">
                Working across Python, C/C++, JavaScript, React, Django,
                Flask, SQL, PostgreSQL, machine learning, deep learning,
                NLP and generative AI.
              </p>
            </div>

            <div className="border border-[#292929] p-7 md:p-9">
              <div className="flex items-center gap-3 text-[#D5FF3F]">
                <Code2 size={19} />
                <span className="font-mono text-[10px] uppercase tracking-widest">
                  Building & Contributing
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-neutral-400">
                Exploring open-source development, building software
                projects and experimenting with ideas that could become
                useful products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Publication philosophy */}
      <section className="container-editorial border-b border-[#292929] py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D5FF3F]">
              Why this exists
            </span>

            <h2 className="font-display mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-5xl">
              The idea behind
              <br />
              <span className="text-[#D5FF3F]">the name.</span>
            </h2>
          </div>

          <div className="md:col-span-8">
            <p className="font-display text-2xl font-bold leading-relaxed text-white md:text-4xl">
              The Last Smart Person isn&apos;t a claim that one person
              knows everything. It&apos;s a reminder that independent
              thinking, curiosity and asking better questions should
              never become rare.
            </p>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-400">
              <p>
                We live in an age of unlimited information, constant
                opinions and increasingly powerful technology. Yet access
                to information doesn&apos;t automatically translate into
                understanding.
              </p>

              <p>
                The ability to question assumptions, examine evidence,
                connect ideas and think independently matters more than
                simply keeping up with everything happening around us.
              </p>

              <p>
                That is the philosophy behind this publication. Not to
                tell people what to think, but to encourage them to think
                more deeply.
              </p>
            </div>

            <div className="mt-10 border-y border-[#292929] py-7">
              <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
                THE GUIDING PRINCIPLE
              </span>
              <p className="font-display mt-3 text-3xl font-black uppercase tracking-tight sm:text-4xl">
                Think beyond the obvious<span className="text-[#D5FF3F]">.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="border-b border-[#292929] bg-[#101010] py-20 md:py-28">
        <div className="container-editorial">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D5FF3F]">
            What we explore
          </span>

          <h2 className="font-display mt-5 max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
            Different fields.
            <br />
            <span className="text-neutral-500">Connected ideas.</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 border-l border-t border-[#292929] sm:grid-cols-2">
            {interests.map((interest) => {
              const Icon = interest.icon;

              return (
                <div
                  key={interest.number}
                  className="border-b border-r border-[#292929] p-7 md:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-neutral-600">
                      {interest.number}
                    </span>
                    <Icon size={21} className="text-[#D5FF3F]" />
                  </div>

                  <h3 className="font-display mt-9 text-2xl font-black uppercase tracking-tight md:text-3xl">
                    {interest.title}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-500">
                    {interest.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Host and formats */}
      <section className="container-editorial border-b border-[#292929] py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D5FF3F]">
              The voice behind the ideas
            </span>

            <h2 className="font-display mt-6 text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl">
              One host.
              <br />
              <span className="text-[#D5FF3F]">Infinite</span>
              <br />
              questions.
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-lg leading-relaxed text-neutral-400">
              As the founder and host, I use @lastsmartperson to explore
              ideas through independent research, explainers, video essays
              and conversations. The objective is to make complex subjects
              accessible without stripping away the depth that makes them
              interesting.
            </p>

            <div className="mt-8 space-y-0 border-t border-[#292929]">
              <Link
                href="/watch"
                className="group flex items-center justify-between border-b border-[#292929] py-5"
              >
                <span className="font-display text-lg font-bold uppercase">
                  Video essays & explainers
                </span>
                <ArrowUpRight className="text-neutral-500 transition group-hover:text-[#D5FF3F]" />
              </Link>

              <Link
                href="/listen"
                className="group flex items-center justify-between border-b border-[#292929] py-5"
              >
                <span className="font-display text-lg font-bold uppercase">
                  Podcast & conversations
                </span>
                <ArrowUpRight className="text-neutral-500 transition group-hover:text-[#D5FF3F]" />
              </Link>

              <Link
                href="/"
                className="group flex items-center justify-between border-b border-[#292929] py-5"
              >
                <span className="font-display text-lg font-bold uppercase">
                  Articles & independent perspectives
                </span>
                <ArrowUpRight className="text-neutral-500 transition group-hover:text-[#D5FF3F]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container-editorial py-20 md:py-28">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D5FF3F]">
          This is only the beginning
        </span>

        <h2 className="font-display mt-7 max-w-5xl text-5xl font-black uppercase leading-[0.88] tracking-[-0.06em] md:text-8xl">
          DON&apos;T JUST
          <br />
          CONSUME.
          <br />
          <span className="text-[#D5FF3F]">THINK.</span>
        </h2>

        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-[#292929] pt-8 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm leading-relaxed text-neutral-400 md:text-base">
            Follow the questions, explore the ideas and be part of a
            community that values curiosity over certainty.
          </p>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 bg-[#D5FF3F] px-7 py-4 text-xs font-black uppercase tracking-wider text-black transition hover:bg-white"
          >
            Explore @lastsmartperson
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#292929]">
        <div className="container-editorial flex flex-col justify-between gap-8 py-10 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/"
              className="font-display text-xl font-black tracking-tight"
            >
              @lastsmartperson<span className="text-[#D5FF3F]">.</span>
            </Link>
            <p className="mt-2 font-mono text-[10px] tracking-widest text-neutral-500">
              LSP / THINK BEYOND THE OBVIOUS
            </p>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
            <Link href="/privacy" className="transition hover:text-white">
              Privacy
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
