"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HowItWorks() {
  const steps = [
    {
      n: "1",
      title: "Request",
      text: "Submit your data and annotation requirements through our secure platform.",
    },
    {
      n: "2",
      title: "Review",
      text: "Our experts analyze your project and assign the best-fit annotation team.",
    },
    {
      n: "3",
      title: "Deliver",
      text: "Receive pixel-perfect annotations with comprehensive quality assurance.",
    },
  ];

  const container = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.12 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-10 sm:py-20 text-white">
      {/* soft background glows */}
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="mx-auto max-w-7xl px-6 lg:px-8"
      >
        {/* Heading */}
        <motion.div variants={item} className="mx-auto max-w-3xl text-center">
          <motion.h2
            variants={item}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide"
          >
            How <span className="text-sky-300">It Works</span>
          </motion.h2>

          <p className="mt-4 text-slate-300">
            Simple, efficient process from data submission to delivery
          </p>
        </motion.div>

        {/* Steps */}
        <motion.ol
          variants={container}
          className="mt-10 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3"
        >
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              variants={item}
              className="group relative rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-7 backdrop-blur-xl shadow-2xl"
            >
              {/* accent line */}
              <div className="pointer-events-none absolute inset-x-0 -top-1 h-1 w-full bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 opacity-60" />
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white ring-1 ring-white/20">
                  <span className="text-xl font-extrabold">{s.n}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                    {s.text}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        {/* CTA */}
        <motion.div
          variants={item}
          className="mt-10 flex items-center justify-center"
        >
          <Link
            href="/start-project"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3 text-base sm:text-lg font-semibold text-slate-900 shadow-lg shadow-sky-500/30 ring-1 ring-white/15 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Start Your Project
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="transition group-hover:translate-x-0.5"
              fill="currentColor"
              aria-hidden
            >
              <path d="M13.172 12 8.222 7.05l1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" />
            </svg>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
