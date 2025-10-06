"use client";

import { motion } from "framer-motion";

export default function PartnerSection() {
  const features = [
    {
      title: "Top-Quality Labels",
      text: "Rigorous quality control ensures the highest standards.",
      tone: "from-sky-500 to-cyan-400",
      Icon: ShieldCheckIcon,
    },
    {
      title: "Global Expertise",
      text: "A world-class team providing diverse, multi-functional annotations.",
      tone: "from-violet-500 to-indigo-500",
      Icon: GlobeIcon,
    },
    {
      title: "Scalable Solutions",
      text: "Flexible capacity for projects of any size and complexity.",
      tone: "from-emerald-500 to-teal-500",
      Icon: LayersIcon,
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-10 sm:py-20 text-white">
      {/* soft background glows */}
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={container}
        className="mx-auto max-w-7xl px-6 lg:px-8"
      >
        {/* Heading */}
        <motion.div variants={item} className="mx-auto max-w-3xl text-center">
       
          <motion.h2
            variants={item}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide"
          >
            Your{" "}<span className="text-sky-300">AI Annotation</span> {" "} Partner
          </motion.h2>

          <p className="mt-3 text-slate-300">
            Trusted by teams that demand consistency, scale, and quality.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={container}
          className="mt-12 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3"
        >
          {features.map(({ title, text, tone, Icon }, idx) => (
            <motion.article
              key={title}
              variants={item}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl border border-white/10 bg-white/[0.05] p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition"
            >
              {/* gradient top edge */}
              <div className={`absolute inset-x-0 -top-1 h-1 rounded-t-3xl bg-gradient-to-r ${tone}`} />

              {/* icon badge */}
              <div
                className={`inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${tone} text-white ring-1 ring-white/20 shadow-md`}
              >
                <Icon />
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                {text}
              </p>

              {/* bottom accent + hover micro-interaction */}
              <div className="mt-6 flex items-center gap-2 text-slate-300">
                <span className="h-px w-10 bg-white/20 transition-all group-hover:w-16" />
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  className="transition-transform group-hover:translate-x-0.5"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M13.172 12 8.222 7.05l1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" />
                </svg>
              </div>

              {/* corner glow on hover */}
              <div
                className={`pointer-events-none absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-gradient-to-br ${tone} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-50`}
              />
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- minimal inline icons (no external deps) ---------- */
function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
      <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Zm-1 14-3-3 1.4-1.4 1.6 1.6 3.6-3.6L16 10l-5 6Z" />
    </svg>
  );
}
function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm0 2c1.7 0 3.3.5 4.6 1.4-.8.4-1.6.7-2.5.8-.7.1-1.2.7-1.1 1.4.1.7.7 1.2 1.4 1.1.9-.1 1.8-.3 2.6-.7.1.6.2 1.2.2 1.8 0 3.9-2.5 7.1-5.9 8.2-2.6-.9-4.6-3.1-5.4-5.8.6.1 1.2.2 1.9.2.6 0 1.1-.4 1.2-1 .1-.7-.4-1.3-1.1-1.4-1.1-.1-2.1-.4-3-.9A8 8 0 0 1 12 4Z" />
    </svg>
  );
}
function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
      <path d="M12 2 1 7l11 5 11-5-11-5Zm0 9L1 6v3l11 5 11-5V6l-11 5Zm0 4L1 10v3l11 5 11-5v-3l-11 5Z" />
    </svg>
  );
}
