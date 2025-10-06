"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ServicesSection() {
  const cards = [
    {
      badge: "Most Popular",
      title: "Image Annotation",
      blurb:
        "Pixel-perfect bounding boxes, polygons, and semantic segmentation for computer vision models.",
      href: "/services/image-annotation",
      tone: "from-sky-500 to-cyan-400",
      icon: CameraIcon,
    },
    {
      badge: "Specialized",
      title: "Medical Annotation",
      blurb:
        "HIPAA-compliant medical image labeling by certified healthcare professionals.",
      href: "/services/medical-annotation",
      tone: "from-rose-500 to-pink-500",
      icon: HeartIcon,
    },
    {
      badge: "Global",
      title: "Multilingual Labeling",
      blurb:
        "Text annotation and translation services in 50+ languages by native speakers.",
      href: "/services/multilingual-labeling",
      tone: "from-violet-500 to-indigo-500",
      icon: GlobeIcon,
    },
    {
      badge: "Quality",
      title: "Data QA & Cleaning",
      blurb:
        "Comprehensive quality assurance and data cleaning to ensure training-ready datasets.",
      href: "/services/data-qa-cleaning",
      tone: "from-emerald-500 to-teal-500",
      icon: ShieldIcon,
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-16 sm:py-24 text-white">
      {/* soft background glows */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="mx-auto max-w-7xl px-6 lg:px-8"
      >
        {/* Header */}
        <motion.div variants={item} className="mx-auto max-w-3xl text-center">
          
            <motion.h2
            variants={item}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide"
          >
            Our{" "}<span className="text-sky-300"> Annotation </span> {" "} Services
          </motion.h2>

          <p className="mt-4 text-slate-300">
            Comprehensive AI training data services with domain expertise and scalable delivery.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          className="mt-10 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2"
        >
          {cards.map(({ badge, title, blurb, href, tone, icon: Icon }, i) => (
            <motion.article
              key={title}
              variants={item}
              whileHover={{ y: -4 }}
              className="group relative rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-7 backdrop-blur-xl shadow-2xl"
            >
              {/* accent */}
              <div
                className={`pointer-events-none absolute inset-x-0 -top-1 h-1 rounded-3xl w-full bg-gradient-to-r ${tone} opacity-60`}
              />
              <div className="flex items-start gap-4">
                <div
                  className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${tone} text-white ring-1 ring-white/20`}
                >
                  <Icon />
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200 ring-1 ring-white/10">
                    {badge}
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold">{title}</h3>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                {blurb}
              </p>

              <div className="mt-6">
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/15 transition hover:bg-white/15"
                >
                  Learn More
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    className="transition group-hover:translate-x-0.5"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M13.172 12 8.222 7.05l1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" />
                  </svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---- tiny inline icons (no deps) ---- */
function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
      <path d="M20 5h-3.2l-1.2-2H8.4L7.2 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm-8 13a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
      <path d="M12 21s-7.2-4.7-9.6-9C.2 9 .8 5.8 3.3 4.3c1.9-1.2 4.4-.8 5.9.8L12 8l2.8-2.9c1.5-1.6 4-2 5.9-.8 2.5 1.5 3.1 4.7.9 7.7-2.4 3.6-9.6 9-9.6 9Z" />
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
function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
      <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Zm0 18c-3.2-1.2-6-4.8-6-9V6.4l6-2.2 6 2.2V11c0 4.2-2.8 7.8-6 9Z" />
    </svg>
  );
}
