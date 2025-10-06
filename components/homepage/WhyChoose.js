"use client";

import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Buy Data Annotation Services With Confidence",
      text: "Our expert annotators deliver fast, accurate results—every time.",
      tone: "from-sky-500 to-cyan-400",
      Icon: ShieldCheckIcon,
    },
    {
      title: "Flexible, Scalable Solutions",
      text: "Order data labeling for small or enterprise-scale projects. No job too big or small.",
      tone: "from-violet-500 to-indigo-500",
      Icon: ArrowsExpandIcon,
    },
    {
      title: "Human-in-the-Loop for Quality",
      text: "Hire experienced annotation professionals to ensure top accuracy.",
      tone: "from-emerald-500 to-teal-500",
      Icon: UsersCheckIcon,
    },
    {
      title: "Secure, Compliant Process",
      text: "All projects handled with strict data security and NDA protection.",
      tone: "from-rose-500 to-pink-500",
      Icon: LockShieldIcon,
    },
  ];

  const container = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.15 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-10 sm:py-20 text-white">
      {/* soft background glows */}
      <div className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-12 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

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
            Why Choose <span className="text-sky-300"> AI Taggers?</span>{" "}
          </motion.h2>

          <p className="mt-4 text-slate-300">
            Trusted by Leading AI Teams Worldwide
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          variants={container}
          className="mt-12 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2"
        >
          {features.map(({ title, text, tone, Icon }) => (
            <motion.article
              key={title}
              variants={item}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl border border-white/10 bg-white/[0.05] p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition"
            >
              {/* top gradient accent */}
              <div
                className={`absolute inset-x-0 -top-1 h-1 rounded-t-3xl bg-gradient-to-r ${tone}`}
              />

              {/* icon + title */}
              <div className="flex items-start gap-4">
                <div
                  className={`inline-grid h-12 w-12 flex-none place-items-center rounded-2xl bg-gradient-to-br ${tone} text-white ring-1 ring-white/20 shadow-md`}
                >
                  <Icon />
                </div>
                <h3 className="text-lg sm:text-xl font-bold">{title}</h3>
              </div>

              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                {text}
              </p>

              {/* subtle bottom affordance */}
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

              {/* hover glow */}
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

/* -------- inline icons (no external deps) -------- */
function ShieldCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Z" />
      <path d="M10.8 15.2 8.3 12.7l1.4-1.4 1.1 1.1 3.5-3.5 1.4 1.4-5 5Z" />
    </svg>
  );
}
function ArrowsExpandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M3 10h2V7.4L10.6 13l1.4-1.4L6.4 6H9V4H3v6Zm12.6 1L13.2 12.4 18.6 17H16v2h6v-6h-2v2.6L15.6 11Z" />
    </svg>
  );
}
function UsersCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M9 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm10.5-.5-2.1 2.1-1.4-1.4-1.4 1.4 2.8 2.8 3.5-3.5-1.4-1.4ZM2 20.5c0-3.1 4.5-4.5 7-4.5s7 1.4 7 4.5V22H2v-1.5Z" />
    </svg>
  );
}
function LockShieldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2 5 5v6c0 4.2 2.8 7.8 7 9 4.2-1.2 7-4.8 7-9V5l-7-3Z" />
      <path d="M9 12V9a3 3 0 0 1 6 0v3h1v6H8v-6h1Zm2-3a1 1 0 0 1 2 0v3h-2V9Z" />
    </svg>
  );
}
