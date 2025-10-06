"use client";

import { motion } from "framer-motion";
import Image from "next/image";
// Replace with your actual image
import TeamImg from "@/app/assets/herodown.png";

export default function GlobalExpertise() {
  const points = [
    { text: "GDPR & HIPAA compliant processes", Icon: ShieldIcon },
    { text: "24/7 global coverage across time zones", Icon: GlobeIcon },
    { text: "Domain experts in medical, automotive, and more", Icon: BadgeIcon },
    { text: "Scalable to millions of data points", Icon: LayersIcon },
  ];

  const container = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.12 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-10 sm:py-20 text-white">
      {/* soft backdrop accents */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={container}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8"
      >
        {/* Left copy */}
        <div className="self-center">
         
          <motion.h2
            variants={item}
            className="text-3xl sm:text-4xl lg:text-4xl font-extrabold leading-tight"
          >
            Global Expertise, <span className="text-sky-300">Local Quality</span>
          </motion.h2>

          <motion.p variants={item} className="mt-2 max-w-xl text-slate-300">
            Our worldwide network of annotation specialists brings domain expertise
            and cultural understanding to every project.
          </motion.p>

          <motion.ul variants={container} className="mt-6 space-y-3">
            {points.map(({ text, Icon }, i) => (
              <motion.li
                key={i}
                variants={item}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2"
              >
                <span className="mt-0.5 inline-grid h-4 w-4 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white ring-1 ring-white/20">
                  <Icon />
                </span>
                <span className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
                  {text}
                </span>
              </motion.li>
            ))}
          </motion.ul>

          
        </div>

        {/* Right image */}
        <motion.div variants={item} className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl">
            <div className="absolute inset-x-0 -top-1 h-1 rounded-t-3xl bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500" />
            <Image
              src={TeamImg}
              alt="Our global annotation team"
              className="h-full w-full rounded-2xl object-cover"
              priority
            />
          </div>
          {/* bottom glow bar */}
          <div className="pointer-events-none absolute -bottom-4 left-1/2 h-2 w-64 -translate-x-1/2 rounded-full bg-sky-500/40 blur-sm" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- inline icons (no external deps) ---------- */
function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2 5 5v6c0 4.2 2.8 7.8 7 9 4.2-1.2 7-4.8 7-9V5l-7-3Z" />
      <path d="M10.8 15.2 8.3 12.7l1.4-1.4 1.1 1.1 3.5-3.5 1.4 1.4-5 5Z" />
    </svg>
  );
}
function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm0 2c1.7 0 3.3.5 4.6 1.4-.8.4-1.6.7-2.5.8-.7.1-1.2.7-1.1 1.4.1.7.7 1.2 1.4 1.1.9-.1 1.8-.3 2.6-.7.1.6.2 1.2.2 1.8 0 3.9-2.5 7.1-5.9 8.2-2.6-.9-4.6-3.1-5.4-5.8.6.1 1.2.2 1.9.2.6 0 1.1-.4 1.2-1 .1-.7-.4-1.3-1.1-1.4-1.1-.1-2.1-.4-3-.9A8 8 0 0 1 12 4Z" />
    </svg>
  );
}
function BadgeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2 4 6v6c0 4.4 3 8.3 8 10 5-1.7 8-5.6 8-10V6l-8-4Zm0 5 1.2 2.5L16 10l-2 1.7.6 2.8L12 13.3 9.4 14.5 10 11.7 8 10l2.8-.5L12 7Z" />
    </svg>
  );
}
function LayersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 3 2 8l10 5 10-5-10-5Zm0 7L2 5v3l10 5 10-5V5l-10 5Zm0 4L2 9v3l10 5 10-5V9l-10 5Z" />
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.172 12 8.222 7.05l1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" />
    </svg>
  );
}
