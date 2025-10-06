"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import AiBusinessImg from "../../app/assets/why.avif";

export default function WhyAI() {
  const [open, setOpen] = useState(0);

  const items = [
    {
      title: "enhance decision-making",
      content:
        "Make smarter, data-driven decisions faster with AI’s advanced analytics and predictive capabilities.",
    },
    {
      title: "automate processes",
      content:
        "Streamline repetitive tasks, reduce manual errors, and free up time for innovation by automating workflows.",
    },
    {
      title: "boost profitability",
      content:
        "Leverage AI insights to optimize operations, reduce costs, and maximize business profitability.",
    },
  ];

  // Motion variants
  const container = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.14 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-16 sm:py-20 text-white">
      {/* soft radial glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-sky-700/20 blur-3xl"></div>
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-blue-800/20 blur-3xl"></div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={container}
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8"
      >
        {/* Left */}
        <div>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide"
          >
            Why <span className="text-sky-300">AI</span> in Business
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl text-slate-300 lg:text-base text-sm mx-auto lg:mx-0"
          >
            In today’s digital age, AI isn’t just a buzzword—it’s a
            game-changer! From predictive analytics to chatbots, AI can:
          </motion.p>

          <div className="mt-6 space-y-3">
            {items.map((it, i) => (
              <AccordionItem
                key={it.title}
                index={i}
                title={it.title}
                open={open}
                setOpen={setOpen}
              >
                {it.content}
              </AccordionItem>
            ))}
          </div>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-slate-300 mx-auto lg:mx-0"
          >
            This course will equip you with the knowledge and skills to harness
            the full potential of AI for your business.
          </motion.p>
        </div>

        {/* Right */}
        <motion.div
          variants={fadeUp}
          className="relative mx-auto w-full max-w-[560px]"
        >
          {/* framed card + glow */}
          <div className="absolute inset-0 translate-x-5 translate-y-6 rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-500 opacity-70 blur-xl"></div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative rounded-3xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl shadow-2xl"
          >
            <div className="overflow-hidden rounded-2xl">
              <Image
                src={AiBusinessImg}
                alt="AI handshake in business"
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- subcomponents ---------- */

function AccordionItem({ index, title, open, setOpen, children }) {
  const isOpen = open === index;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4 backdrop-blur-sm transition hover:bg-white/[0.08]"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`acc-panel-${index}`}
        onClick={() => setOpen(isOpen ? -1 : index)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="text-base sm:text-lg font-semibold capitalize">
          {title}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="grid h-8 w-8 place-items-center rounded-full bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/30"
        >
          <PlusIcon />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`acc-panel-${index}`}
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { height: "auto", opacity: 1 },
              collapsed: { height: 0, opacity: 0 },
            }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-3 text-sm text-slate-300 sm:text-[15px] leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function PlusIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M11 5h2v14h-2z" />
      <path d="M5 11h14v2H5z" />
    </svg>
  );
}
