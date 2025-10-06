"use client";

import { motion } from "framer-motion";

export default function WhatWeOffer() {
  const offers = [
    {
      title: "Image Annotation",
      text: "Buy high-quality image labeling for computer vision, e-commerce, and automotive AI.",
      tone: "from-sky-500 to-cyan-400",
      Icon: CameraIcon,
    },
    {
      title: "Medical Annotation",
      text: "Order expert medical data labeling for healthcare and pharmaceutical projects.",
      tone: "from-rose-500 to-pink-500",
      Icon: MedicalIcon,
    },
    {
      title: "Multilingual Labeling",
      text: "Hire global experts for annotation in 50+ languages.",
      tone: "from-violet-500 to-indigo-500",
      Icon: GlobeIcon,
    },
    {
      title: "Data QA & Cleaning",
      text: "Ensure your AI learns from clean, validated data—order our QA services now.",
      tone: "from-emerald-500 to-teal-500",
      Icon: ShieldIcon,
    },
    {
      title: "Receive Your Data",
      text: "Download your accurately annotated, ready-to-use data—on time.",
      tone: "from-amber-500 to-orange-500",
      Icon: DownloadIcon,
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-10 sm:py-20 text-white">
      {/* background glow */}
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
            What{" "}<span className="text-sky-300">We Offer</span>
          </motion.h2>

          <p className="mt-4 text-slate-300 text-lg">
            Comprehensive Annotation Solutions
          </p>
        </motion.div>

        {/* Offerings - 3 columns on large screens */}
        <motion.div
          variants={container}
          className="mt-12 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3"
        >
          {offers.slice(0, 3).map(({ title, text, tone, Icon }) => (
            <Card key={title} title={title} text={text} tone={tone} Icon={Icon} />
          ))}
        </motion.div>

        {/* Bottom row - 2 cards centered on large screens */}
        <motion.div
          variants={container}
          className="mt-6 sm:mt-8 flex justify-center"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-2xl">
            {offers.slice(3, 5).map(({ title, text, tone, Icon }) => (
              <Card key={title} title={title} text={text} tone={tone} Icon={Icon} />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* -------- Card Component -------- */
function Card({ title, text, tone, Icon }) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
      }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative rounded-3xl border border-white/10 bg-white/[0.05] p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-300 h-full"
    >
      {/* gradient line */}
      <div
        className={`absolute inset-x-0 -top-1 h-1 rounded-t-3xl bg-gradient-to-r ${tone}`}
      />

      {/* icon badge */}
      <div
        className={`inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${tone} text-white ring-1 ring-white/20 shadow-lg`}
      >
        <Icon />
      </div>

      <h3 className="mt-4 text-lg sm:text-xl font-bold text-white">{title}</h3>
      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
        {text}
      </p>

      {/* hover accent */}
      <div className="mt-6 flex items-center gap-2 text-slate-300">
        <span className="h-px w-10 bg-white/20 transition-all group-hover:w-16 group-hover:bg-white/40" />
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className="transition-transform group-hover:translate-x-1"
          fill="currentColor"
          aria-hidden
        >
          <path d="M13.172 12 8.222 7.05l1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" />
        </svg>
      </div>

      {/* glow effect */}
      <div
        className={`pointer-events-none absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-gradient-to-br ${tone} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-50`}
      />
    </motion.article>
  );
}

/* --------- Inline SVG Icons ---------- */
function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M20 5h-3.2l-1.2-2H8.4L7.2 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm-8 13a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z" />
    </svg>
  );
}
function MedicalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M21 7h-4V3h-2v4h-4V3H9v4H5v2h4v4H5v2h4v4h2v-4h4v4h2v-4h4v-2h-4V9h4V7Zm-6 6h-4V9h4v4Z" />
    </svg>
  );
}
function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2c1.7 0 3.3.5 4.6 1.4-.8.4-1.6.7-2.5.8-.7.1-1.2.7-1.1 1.4.1.7.7 1.2 1.4 1.1.9-.1 1.8-.3 2.6-.7.1.6.2 1.2.2 1.8 0 3.9-2.5 7.1-5.9 8.2-2.6-.9-4.6-3.1-5.4-5.8.6.1 1.2.2 1.9.2.6 0 1.1-.4 1.2-1 .1-.7-.4-1.3-1.1-1.4-1.1-.1-2.1-.4-3-.9A8 8 0 0 1 12 4Z" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Zm0 18c-3.2-1.2-6-4.8-6-9V6.4l6-2.2 6 2.2V11c0 4.2-2.8 7.8-6 9Z" />
    </svg>
  );
}
function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12 3v12l4-4 1.4 1.4L12 18.8l-5.4-5.4L8 11l4 4V3h0Z" />
      <path d="M5 19h14v2H5v-2Z" />
    </svg>
  );
}