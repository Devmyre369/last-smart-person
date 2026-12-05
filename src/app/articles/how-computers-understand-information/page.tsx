import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Binary,
  BookOpen,
  ChevronRight,
  Clock3,
  Cpu,
  Lightbulb,
  Network,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How Computers Actually Understand Information",
  description:
    "From electrical signals and binary to transistors, logic gates, processors and artificial intelligence. Discover how computers represent and process information.",
  openGraph: {
    title: "How Computers Actually Understand Information",
    description:
      "A journey from electrical signals to the digital world.",
    type: "article",
  },
};

const contents = [
  { id: "introduction", label: "The fundamental question" },
  { id: "binary", label: "Why binary?" },
  { id: "electricity", label: "From electricity to bits" },
  { id: "logic-gates", label: "The language of logic" },
  { id: "transistors", label: "The transistor revolution" },
  { id: "representation", label: "How data is represented" },
  { id: "processor", label: "Inside the processor" },
  { id: "memory", label: "Memory and storage" },
  { id: "software", label: "From code to computation" },
  { id: "ai", label: "What about artificial intelligence?" },
  { id: "conclusion", label: "The bigger picture" },
];

function SectionHeading({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-7 border-b border-[var(--border)] pb-5">
      <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
        SECTION {number}
      </span>
      <h2 className="font-display mt-3 text-3xl font-bold uppercase leading-tight tracking-tight md:text-4xl">
        {children}
      </h2>
    </div>
  );
}

function BinaryVisual() {
  const bits = [
    "0", "1", "0", "1", "1", "0", "0", "1",
    "1", "0", "1", "0", "0", "1", "1", "0",
  ];

  return (
    <div className="border border-[var(--border)] bg-[#101410] p-6 md:p-9">
      <div className="mb-7 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-widest text-neutral-500">
          DIGITAL REPRESENTATION
        </span>
        <Binary size={20} className="text-accent" />
      </div>

      <div className="grid grid-cols-8 gap-2 md:gap-3">
        {bits.map((bit, index) => (
          <div
            key={index}
            className={`flex aspect-square items-center justify-center font-mono text-lg font-bold md:text-2xl ${
              bit === "1"
                ? "bg-accent text-black"
                : "border border-[#303030] bg-[#191919] text-neutral-500"
            }`}
          >
            {bit}
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-6">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 bg-accent" />
          <span className="font-mono text-[10px] text-neutral-400">
            1 / HIGH STATE
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 border border-neutral-600 bg-[#191919]" />
          <span className="font-mono text-[10px] text-neutral-400">
            0 / LOW STATE
          </span>
        </div>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-neutral-500">
        An illustrative sequence of bits. Real electrical implementations
        depend on the circuit's voltage thresholds and logic conventions.
      </p>
    </div>
  );
}

function LogicGate({
  name,
  expression,
  description,
  rows,
}: {
  name: string;
  expression: string;
  description: string;
  rows: string[][];
}) {
  return (
    <div className="border border-[var(--border)] bg-[#111111] p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-bold uppercase">{name}</h3>
        <span className="font-mono text-xs text-accent">{expression}</span>
      </div>

      <p className="mt-3 min-h-12 text-sm leading-relaxed text-neutral-500">
        {description}
      </p>

      <div className="mt-5">
        <div className="grid grid-cols-3 border-b border-[var(--border)] pb-2 font-mono text-[10px] text-neutral-500">
          <span>INPUT A</span>
          <span>INPUT B</span>
          <span>OUTPUT</span>
        </div>

        {rows.map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-3 border-b border-[var(--border)] py-2 font-mono text-sm"
          >
            {row.map((value, cellIndex) => (
              <span
                key={cellIndex}
                className={cellIndex === 2 ? "text-accent" : "text-neutral-300"}
              >
                {value}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProcessStep({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-5 border-b border-[var(--border)] py-6 last:border-b-0">
      <span className="font-mono text-sm text-accent">{number}</span>
      <div>
        <h3 className="font-display text-xl font-bold uppercase">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function ComputerInformationArticle() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#090909]/95 backdrop-blur-xl">
        <div className="container-editorial flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-xl font-black tracking-tighter sm:text-2xl"
          >
            @lastsmartperson<span className="text-accent">.</span>
          </Link>

          <Link
            href="/category/technology"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-400 transition hover:text-accent"
          >
            <ArrowLeft size={15} />
            Technology
          </Link>
        </div>
      </header>

      {/* Article hero */}
      <section className="container-editorial border-b border-[var(--border)] py-16 md:py-24">
        <div className="flex flex-wrap items-center gap-3">
          <span className="section-label">Technology / Computing</span>
          <span className="text-neutral-700">/</span>
          <span className="font-mono text-[10px] tracking-widest text-neutral-500">
            FEATURE 001
          </span>
        </div>

        <h1 className="font-display mt-10 max-w-6xl text-[clamp(3.1rem,8.5vw,8rem)] font-black uppercase leading-[0.86] tracking-[-0.07em]">
          HOW COMPUTERS
          <br />
          ACTUALLY
          <br />
          <span className="text-accent">UNDERSTAND</span>
          <br />
          INFORMATION.
        </h1>

        <div className="mt-12 grid gap-8 border-t border-[var(--border)] pt-7 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="max-w-2xl text-lg leading-relaxed text-neutral-300 md:text-xl">
              Every photograph, message, video game and artificial
              intelligence system begins with something surprisingly simple:
              physical states that represent information.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 font-mono text-[10px] tracking-widest text-neutral-500 md:col-span-5 md:justify-end md:pt-2">
            <span className="flex items-center gap-2">
              <Clock3 size={14} /> 12 MIN READ
            </span>
            <span className="flex items-center gap-2">
              <BookOpen size={14} /> EXPLAINED
            </span>
            <span>FOUNDATIONS / 001</span>
          </div>
        </div>

        {/* Cover illustration */}
        <div className="relative mt-14 flex min-h-[260px] items-center justify-center overflow-hidden border border-[var(--border)] bg-[#101410] py-14 md:min-h-[390px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(213,255,63,0.12),transparent_60%)]" />
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:36px_36px]" />

          <div className="relative text-center">
            <div className="font-mono text-[clamp(3rem,10vw,8rem)] font-bold tracking-[0.12em] text-white">
              0101<span className="text-accent">1010</span>
            </div>
            <div className="mt-5 flex items-center justify-center gap-3 text-accent">
              <span className="h-px w-10 bg-accent" />
              <Cpu size={22} />
              <span className="h-px w-10 bg-accent" />
            </div>
            <p className="mt-5 font-mono text-[10px] tracking-[0.35em] text-neutral-500">
              FROM PHYSICAL SIGNALS TO DIGITAL INFORMATION
            </p>
          </div>

          <span className="absolute bottom-5 left-5 font-mono text-[9px] tracking-widest text-neutral-600">
            LSP / TECHNOLOGY
          </span>
          <span className="absolute right-5 top-5 font-mono text-[9px] text-neutral-600">
            FIG. 001
          </span>
        </div>
      </section>

      {/* Article body */}
      <div className="container-editorial grid gap-14 py-16 lg:grid-cols-12 lg:gap-20">
        {/* Table of contents */}
        <aside className="h-fit lg:sticky lg:top-28 lg:col-span-3">
          <span className="section-label">In this investigation</span>

          <nav className="mt-6 border-l border-[var(--border)]">
            {contents.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex gap-3 border-l border-transparent py-2 pl-4 text-xs leading-relaxed text-neutral-500 transition hover:border-accent hover:text-white"
              >
                <span className="font-mono text-[9px] text-neutral-700 group-hover:text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-10 border border-[var(--border)] bg-[#101010] p-5">
            <Lightbulb size={20} className="text-accent" />
            <p className="mt-4 text-sm font-semibold">A useful question</p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-500">
              If computers only operate on physical signals, how can they
              display a photograph or play music?
            </p>
          </div>
        </aside>

        {/* Main article */}
        <article className="min-w-0 max-w-3xl lg:col-span-9">
          <section id="introduction" className="scroll-mt-28">
            <SectionHeading number="01">
              The fundamental question
            </SectionHeading>

            <p className="text-lg leading-relaxed text-neutral-300">
              Think about what happens when you open a photograph on your
              phone. You see faces, colours, shapes and familiar surroundings.
              When you play a song, you hear instruments and voices. When you
              send a message, another person sees words on their screen.
            </p>

            <p className="mt-6">
              These experiences feel natural to us. But the device displaying
              them does not experience a photograph, hear a melody or read a
              sentence as a human does.
            </p>

            <p className="mt-6">
              At the physical level, a computer operates through electronic
              circuits. Those circuits implement operations on encoded
              information. Software gives those operations structure and
              meaning within a particular application.
            </p>

            <p className="mt-6">
              To understand the digital world, we need to travel through
              several layers: binary, electrical signals, logic gates,
              transistors, data representation and processors.
            </p>
          </section>

          <section id="binary" className="mt-20 scroll-mt-28">
            <SectionHeading number="02">Why binary?</SectionHeading>

            <p>
              Our everyday number system is decimal. It uses ten symbols,
              from 0 to 9. Computers, however, commonly represent information
              using a binary system with just two symbols: 0 and 1.
            </p>

            <p className="mt-6">
              A single binary digit is called a <strong>bit</strong>. It is the
              smallest unit of information in the binary representation used
              by digital computers.
            </p>

            <BinaryVisual />

            <h3 className="font-display mt-10 text-2xl font-bold uppercase">
              Understanding a binary number
            </h3>

            <p className="mt-4">
              Each position in a binary number represents a power of two.
              Consider the number <strong className="text-accent">1011</strong>.
            </p>

            <div className="my-7 overflow-x-auto border border-[var(--border)] bg-[#111111] p-5">
              <div className="grid min-w-[300px] grid-cols-4 gap-2 text-center">
                {["1", "0", "1", "1"].map((value, index) => (
                  <div key={index}>
                    <div className="font-mono text-2xl font-bold text-accent">
                      {value}
                    </div>
                    <div className="mt-2 font-mono text-xs text-neutral-500">
                      2^{3 - index}
                    </div>
                    <div className="mt-2 font-mono text-xs text-neutral-300">
                      {Number(value) * 2 ** (3 - index)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 border-t border-[var(--border)] pt-4 text-center">
                <span className="font-mono text-sm text-neutral-400">
                  8 + 0 + 2 + 1 ={" "}
                </span>
                <span className="font-mono text-xl font-bold text-accent">
                  11
                </span>
                <span className="ml-2 text-xs text-neutral-500">
                  (decimal)
                </span>
              </div>
            </div>

            <p>
              Binary is useful because electronic circuits can distinguish
              between two defined logic states. Two-state logic can be
              implemented reliably using physical systems with appropriate
              voltage margins and noise tolerance.
            </p>

            <p className="mt-6">
              Binary is not the only possible way to build a computing system.
              It is, however, an exceptionally practical foundation for modern
              digital electronics.
            </p>
          </section>

          <section id="electricity" className="mt-20 scroll-mt-28">
            <SectionHeading number="03">
              From electricity to bits
            </SectionHeading>

            <p>
              A computer's circuits contain electrical signals. In a digital
              circuit, a voltage is interpreted according to defined
              thresholds as a logical LOW or HIGH.
            </p>

            <div className="my-8 border border-[var(--border)] bg-[#101010] p-6 md:p-8">
              <span className="font-mono text-[10px] tracking-widest text-neutral-500">
                CONCEPTUAL DIGITAL SIGNAL
              </span>

              <div className="mt-7 flex h-28 items-end gap-1">
                {[0, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0].map(
                  (value, index) => (
                    <div
                      key={index}
                      className="relative flex-1"
                      style={{ height: value ? "85%" : "18%" }}
                    >
                      <div
                        className={`absolute inset-0 ${
                          value ? "bg-accent" : "bg-[#454545]"
                        }`}
                      />
                    </div>
                  )
                )}
              </div>

              <div className="mt-4 flex justify-between font-mono text-[9px] text-neutral-600">
                <span>LOW STATE</span>
                <span>HIGH STATE</span>
                <span>TIME →</span>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-neutral-500">
                Simplified illustration. Actual digital signals have finite
                rise and fall times, noise margins and implementation-specific
                voltage thresholds.
              </p>
            </div>

            <p>
              A logical 1 does not universally mean exactly 5 volts, and a
              logical 0 does not universally mean exactly zero volts. The
              permitted ranges depend on the circuit technology and its
              specifications.
            </p>

            <p className="mt-6">
              The important idea is that a circuit can distinguish two
              electrical conditions and use them to represent two logical
              values.
            </p>
          </section>

          <section id="logic-gates" className="mt-20 scroll-mt-28">
            <SectionHeading number="04">
              The language of logic
            </SectionHeading>

            <p>
              Binary digits become powerful when circuits can perform
              operations on them. This is where Boolean algebra and logic
              gates enter the picture.
            </p>

            <p className="mt-6">
              Logic gates are fundamental digital circuits that take one or
              more binary inputs and produce a binary output.
            </p>

            <div className="my-8 grid gap-4">
              <LogicGate
                name="AND"
                expression="A · B"
                description="The output is 1 only when both inputs are 1."
                rows={[
                  ["0", "0", "0"],
                  ["0", "1", "0"],
                  ["1", "0", "0"],
                  ["1", "1", "1"],
                ]}
              />

              <LogicGate
                name="OR"
                expression="A + B"
                description="The output is 1 when at least one input is 1."
                rows={[
                  ["0", "0", "0"],
                  ["0", "1", "1"],
                  ["1", "0", "1"],
                  ["1", "1", "1"],
                ]}
              />

              <LogicGate
                name="XOR"
                expression="A ⊕ B"
                description="The output is 1 when the two inputs are different."
                rows={[
                  ["0", "0", "0"],
                  ["0", "1", "1"],
                  ["1", "0", "1"],
                  ["1", "1", "0"],
                ]}
              />
            </div>

            <p>
              These simple operations can be combined to build more
              sophisticated circuits, including adders, comparators,
              multiplexers and control logic.
            </p>

            <p className="mt-6">
              For example, a full adder combines binary inputs to calculate a
              sum and a carry. Connect many such circuits and you can build
              arithmetic units capable of performing calculations on larger
              numbers.
            </p>
          </section>

          <section id="transistors" className="mt-20 scroll-mt-28">
            <SectionHeading number="05">
              The transistor revolution
            </SectionHeading>

            <p>
              Logic gates explain what digital circuits do. But what physical
              component makes those circuits possible?
            </p>

            <p className="mt-6">
              One of the most important answers is the <strong>transistor</strong>.
              A transistor is a semiconductor device that can control
              electrical current. In digital circuits, transistors are
              arranged to implement switching and logic functions.
            </p>

            <div className="my-8 border border-[var(--border)] bg-[#101410] p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-accent/40 bg-accent/10">
                  <Zap size={29} className="text-accent" />
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-accent">
                    THE BUILDING BLOCK
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold uppercase">
                    Transistor
                  </h3>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-neutral-400">
                Transistors can be arranged into circuits that control and
                transform signals. Modern processors contain enormous
                networks of these devices working together.
              </p>
            </div>

            <p>
              Modern processors commonly use MOSFET-based technologies.
              Transistors can be combined into complementary logic circuits,
              such as CMOS gates, to implement digital operations efficiently.
            </p>

            <p className="mt-6">
              This is the connection between the microscopic world of
              semiconductor physics and the software running on your laptop.
              Billions of carefully engineered devices cooperate to execute
              instructions.
            </p>
          </section>

          <section id="representation" className="mt-20 scroll-mt-28">
            <SectionHeading number="06">
              How data is represented
            </SectionHeading>

            <p>
              A computer does not need a separate physical mechanism for
              every kind of information. Instead, different types of
              information are encoded as patterns of bits.
            </p>

            <div className="my-8 overflow-x-auto border border-[var(--border)]">
              <table className="w-full min-w-[440px] border-collapse text-left text-sm">
                <thead className="bg-[#171717] font-mono text-[10px] tracking-wider text-neutral-500">
                  <tr>
                    <th className="p-4">INFORMATION</th>
                    <th className="p-4">REPRESENTATION</th>
                    <th className="p-4">EXAMPLE</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Numbers", "Binary values", "1011 = 11"],
                    ["Text", "Character encoding", "A = 01000001 (ASCII)"],
                    ["Images", "Pixel values", "RGB colour channels"],
                    ["Audio", "Digital samples", "Amplitude over time"],
                    ["Video", "Frames + audio", "Sequence of images"],
                  ].map((row) => (
                    <tr
                      key={row[0]}
                      className="border-t border-[var(--border)]"
                    >
                      <td className="p-4 font-semibold text-white">{row[0]}</td>
                      <td className="p-4 text-neutral-400">{row[1]}</td>
                      <td className="p-4 font-mono text-xs text-accent">
                        {row[2]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="font-display mt-10 text-2xl font-bold uppercase">
              How does a computer store a letter?
            </h3>

            <p className="mt-4">
              Consider the letter A. In ASCII, uppercase A is assigned the
              decimal value 65. That value can be represented in binary as
              01000001 using eight bits.
            </p>

            <div className="my-7 border border-[var(--border)] bg-[#111111] p-6">
              <span className="font-mono text-[10px] tracking-widest text-neutral-500">
                CHARACTER ENCODING / ASCII
              </span>
              <div className="mt-5 flex items-center gap-5">
                <span className="font-display text-6xl font-black text-accent">
                  A
                </span>
                <ChevronRight className="text-neutral-600" />
                <div>
                  <p className="font-mono text-xl font-bold tracking-wider">
                    01000001
                  </p>
                  <p className="mt-2 font-mono text-xs text-neutral-500">
                    DECIMAL VALUE: 65
                  </p>
                </div>
              </div>
            </div>

            <p>
              For modern text, Unicode provides a much larger collection of
              characters and symbols. Encodings such as UTF-8 define how
              Unicode text is represented as bytes.
            </p>

            <h3 className="font-display mt-10 text-2xl font-bold uppercase">
              What about images and sound?
            </h3>

            <p className="mt-4">
              A digital image is commonly represented as a grid of pixels.
              Each pixel stores colour information, often using channels such
              as red, green and blue. The pixel values are encoded into bits.
            </p>

            <p className="mt-6">
              Digital audio is commonly represented by measuring an analogue
              sound signal at regular intervals. Each measurement is a sample,
              and its amplitude is encoded as a numerical value.
            </p>

            <p className="mt-6">
              The computer processes the encoded values. Software interprets
              those values as pixels, characters, audio samples or other
              structures.
            </p>
          </section>

          <section id="processor" className="mt-20 scroll-mt-28">
            <SectionHeading number="07">
              Inside the processor
            </SectionHeading>

            <p>
              We now have binary data, logic circuits and ways to represent
              different types of information. But how does a computer
              actually execute a program?
            </p>

            <p className="mt-6">
              The central processing unit, or CPU, is a processor that
              executes instructions. Its architecture defines an instruction
              set: the operations that software and machine code can request.
            </p>

            <div className="my-8 border border-[var(--border)] bg-[#101010] p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-widest text-neutral-500">
                  SIMPLIFIED INSTRUCTION CYCLE
                </span>
                <Cpu size={21} className="text-accent" />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["01", "FETCH", "Retrieve an instruction."],
                  ["02", "DECODE", "Determine what it means."],
                  ["03", "EXECUTE", "Perform the operation."],
                ].map((step, index) => (
                  <div
                    key={step[0]}
                    className="relative border border-[var(--border)] p-5"
                  >
                    <span className="font-mono text-xs text-accent">
                      {step[0]}
                    </span>
                    <h3 className="font-display mt-4 text-xl font-bold">
                      {step[1]}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                      {step[2]}
                    </p>
                    {index < 2 && (
                      <ArrowRight
                        className="absolute -right-3 top-1/2 z-10 hidden bg-[#101010] text-accent sm:block"
                        size={20}
                      />
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs leading-relaxed text-neutral-500">
                This is a simplified conceptual model. Modern processors use
                pipelining, caching, out-of-order execution and other
                techniques, so many instructions can be in different stages
                simultaneously.
              </p>
            </div>

            <h3 className="font-display mt-10 text-2xl font-bold uppercase">
              A simple example
            </h3>

            <p className="mt-4">
              Imagine a program that adds two numbers. The processor may
              execute instructions to load values into registers, perform an
              arithmetic operation using its execution units and store or
              otherwise use the result.
            </p>

            <p className="mt-6">
              The arithmetic logic unit (ALU) performs operations such as
              addition, subtraction and comparisons. Registers provide
              extremely fast storage for values the processor is currently
              working with.
            </p>

            <p className="mt-6">
              All of this is coordinated by the processor's architecture and
              control mechanisms.
            </p>
          </section>

          <section id="memory" className="mt-20 scroll-mt-28">
            <SectionHeading number="08">
              Memory and storage
            </SectionHeading>

            <p>
              A processor cannot work efficiently if it has no place to
              retrieve instructions and data from. Computers therefore use
              several kinds of memory and storage, each serving a different
              purpose.
            </p>

            <div className="my-8 space-y-3">
              {[
                {
                  name: "CPU Registers",
                  detail: "Tiny, extremely fast storage inside the processor.",
                  position: "IMMEDIATE WORKING DATA",
                },
                {
                  name: "CPU Cache",
                  detail: "Keeps frequently needed data close to the processor.",
                  position: "FAST ACCESS",
                },
                {
                  name: "RAM",
                  detail: "Holds active programs and data while they run.",
                  position: "WORKING MEMORY",
                },
                {
                  name: "SSD / Storage",
                  detail: "Retains programs and files even when power is off.",
                  position: "LONG-TERM STORAGE",
                },
              ].map((item, index) => (
                <div
                  key={item.name}
                  className="grid gap-3 border border-[var(--border)] bg-[#111111] p-5 sm:grid-cols-12 sm:items-center"
                >
                  <span className="font-mono text-xs text-accent sm:col-span-1">
                    0{index + 1}
                  </span>
                  <div className="sm:col-span-7">
                    <h3 className="font-display text-lg font-bold uppercase">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                      {item.detail}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] tracking-wider text-neutral-600 sm:col-span-4 sm:text-right">
                    {item.position}
                  </span>
                </div>
              ))}
            </div>

            <p>
              This hierarchy exists because no single storage technology
              offers the best combination of speed, capacity, cost and
              persistence.
            </p>

            <p className="mt-6">
              RAM is generally volatile: its contents are not retained when
              power is removed. SSDs use non-volatile flash memory to preserve
              data without continuous power.
            </p>
          </section>

          <section id="software" className="mt-20 scroll-mt-28">
            <SectionHeading number="09">
              From code to computation
            </SectionHeading>

            <p>
              Hardware provides the physical machinery. Software tells that
              machinery what operations to perform and how to combine them
              into useful behaviour.
            </p>

            <p className="mt-6">
              Programmers usually write code in languages such as C, Python
              or JavaScript. These languages provide abstractions that make
              it easier to express algorithms and build complex systems.
            </p>

            <div className="my-8 border border-[var(--border)] bg-[#101010] p-6">
              <span className="font-mono text-[10px] tracking-widest text-neutral-500">
                FROM SOURCE CODE TO EXECUTION
              </span>

              <div className="mt-6 space-y-2 text-center">
                {[
                  "SOURCE CODE",
                  "COMPILER / INTERPRETER",
                  "MACHINE INSTRUCTIONS",
                  "PROCESSOR",
                  "PHYSICAL OPERATIONS",
                ].map((item, index) => (
                  <div key={item}>
                    <div
                      className={`border px-4 py-4 font-mono text-[10px] tracking-widest ${
                        index === 4
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-[var(--border)] bg-[#171717] text-neutral-300"
                      }`}
                    >
                      {item}
                    </div>
                    {index < 4 && (
                      <div className="py-1 text-accent">↓</div>
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-neutral-500">
                A simplified pathway. Actual execution varies by programming
                language, runtime, compiler, operating system and processor
                architecture.
              </p>
            </div>

            <p>
              A compiler can translate source code into machine instructions.
              An interpreter or runtime may execute or translate code through
              different mechanisms. Operating systems coordinate resources
              such as memory, files, processes and hardware devices.
            </p>

            <p className="mt-6">
              The result is a stack of abstractions: humans express ideas in
              programming languages, software transforms those instructions
              and hardware ultimately performs physical operations.
            </p>
          </section>

          <section id="ai" className="mt-20 scroll-mt-28">
            <SectionHeading number="10">
              What about artificial intelligence?
            </SectionHeading>

            <p>
              If computers operate on encoded data and instructions, how can
              they generate images, translate languages or answer complex
              questions?
            </p>

            <p className="mt-6">
              Artificial intelligence builds on the same computing
              foundations. AI systems still run on processors, use memory,
              represent information numerically and execute mathematical
              operations.
            </p>

            <p className="mt-6">
              Modern neural networks are made of computational units
              connected through parameters called weights. During training,
              these parameters are adjusted using data and optimisation
              algorithms so that the network becomes better at a particular
              task.
            </p>

            <div className="my-8 border border-[var(--border)] bg-[#101410] p-6 md:p-8">
              <span className="font-mono text-[10px] tracking-widest text-accent">
                A SIMPLIFIED AI PIPELINE
              </span>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["01", "INPUT", "Text / image"],
                  ["02", "ENCODING", "Numbers"],
                  ["03", "MODEL", "Mathematical operations"],
                  ["04", "OUTPUT", "Prediction / response"],
                ].map((step) => (
                  <div
                    key={step[0]}
                    className="border border-[var(--border)] bg-[#151515] p-4"
                  >
                    <span className="font-mono text-[10px] text-accent">
                      {step[0]}
                    </span>
                    <h3 className="font-display mt-4 text-sm font-bold">
                      {step[1]}
                    </h3>
                    <p className="mt-2 text-[10px] leading-relaxed text-neutral-500">
                      {step[2]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p>
              For example, a language model converts text into tokens and
              numerical representations. It processes those representations
              through layers of mathematical operations and produces
              probability distributions over possible next tokens.
            </p>

            <p className="mt-6">
              This can produce remarkably capable behaviour. But it does not
              mean that the computer has human consciousness or experiences
              meaning in the way a person does.
            </p>

            <p className="mt-6">
              AI is not separate from computing. It is one of the most
              sophisticated applications of the same foundations we have
              explored throughout this article.
            </p>
          </section>

          <section id="conclusion" className="mt-20 scroll-mt-28">
            <SectionHeading number="11">The bigger picture</SectionHeading>

            <p className="text-lg leading-relaxed text-neutral-300">
              A computer does not need to understand the world as a human
              does to transform it.
            </p>

            <p className="mt-6">
              It needs physical components capable of representing states,
              circuits capable of transforming those states, architectures
              capable of executing instructions and software capable of
              organising operations into useful systems.
            </p>

            <p className="mt-6">
              The photograph on your screen, the message you send, the game
              you play and the AI system you interact with all depend on
              layers of engineering built upon these principles.
            </p>

            <p className="mt-6">
              What appears to be a digital world of limitless possibilities
              is, at its foundation, an extraordinary collaboration between
              physics, mathematics, electronics and computer science.
            </p>

            <div className="mt-10 border-l-2 border-accent bg-[#111111] p-6 md:p-8">
              <span className="font-mono text-[10px] tracking-widest text-accent">
                THE IDEA TO REMEMBER
              </span>
              <p className="font-display mt-4 text-2xl font-bold uppercase leading-tight md:text-3xl">
                The digital world is built from physical reality, organised
                through mathematics and brought to life by computation.
              </p>
            </div>
          </section>

          {/* Further reading */}
          <section className="mt-20 border-t border-[var(--border)] pt-10">
            <span className="section-label">Continue exploring</span>
            <h2 className="font-display mt-4 text-3xl font-bold uppercase">
              What comes next?
            </h2>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <Link
                href="/category/technology"
                className="group border border-[var(--border)] p-6 transition hover:border-accent"
              >
                <span className="font-mono text-[10px] text-neutral-600">
                  TECHNOLOGY / 001
                </span>
                <h3 className="font-display mt-4 text-xl font-bold uppercase group-hover:text-accent">
                  Explore the Technology section
                </h3>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Explore <ArrowUpRight size={15} />
                </span>
              </Link>

              <div className="border border-[var(--border)] bg-[#111111] p-6">
                <span className="font-mono text-[10px] text-neutral-600">
                  NEXT INVESTIGATION
                </span>
                <h3 className="font-display mt-4 text-xl font-bold uppercase">
                  What Actually Happens When an AI Thinks?
                </h3>
                <span className="mt-6 inline-block font-mono text-[9px] tracking-widest text-neutral-600">
                  COMING NEXT
                </span>
              </div>
            </div>
          </section>

          <div className="mt-16 border-t border-[var(--border)] pt-7">
            <span className="font-mono text-[10px] tracking-widest text-neutral-600">
              END OF FEATURE 001
            </span>
            <p className="mt-3 font-display text-xl font-bold uppercase">
              Think beyond the obvious.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent transition hover:text-white"
            >
              <ArrowLeft size={15} /> Back to @lastsmartperson
            </Link>
          </div>
        </article>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--border)]">
        <div className="container-editorial flex flex-col justify-between gap-6 py-10 sm:flex-row sm:items-center">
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

          <div className="flex gap-6 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            <Link href="/about" className="hover:text-white">
              About
            </Link>
            <Link href="/category/technology" className="hover:text-white">
              Technology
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