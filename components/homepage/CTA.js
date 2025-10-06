"use client";

import { motion } from "framer-motion";

export default function CTADiscuss() {
  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-10 sm:py-20 text-white">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Framed card */}
        <div className="relative rounded-[22px] border border-white/15 bg-white/[0.04] p-8 sm:p-12 backdrop-blur-xl shadow-[0_12px_40px_rgba(2,12,27,0.45)]">
          {/* top rail + icon (like screenshot) */}
          <div className="pointer-events-none absolute -top-7 left-8 right-8 flex items-center justify-between">
            <span className="h-3 w-3 rounded-full bg-white/80 ring-4 ring-white/20" />
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow-lg ring-2 ring-white/20">
                <SparkIcon />
              </div>
              <div className="absolute inset-0 -z-10 rounded-full bg-sky-500/30 blur-xl" />
            </div>
            <span className="h-3 w-3 rounded-full bg-white/80 ring-4 ring-white/20" />
          </div>

          {/* content */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-wide">
              Have a project? <span className="text-sky-300">Let&apos;s discuss it.</span>
            </h2>
            <p className="mt-4 text-slate-300">
              Get expert annotation services tailored to your AI training needs. Contact us for a
              custom quote.
            </p>

            {/* actions */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#schedule"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <PhoneIcon className="mr-2" />
                Schedule a Call
              </a>
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/30 ring-1 ring-white/10 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <BoltIcon className="mr-2" />
                Get Free Quote
              </a>
            </div>
          </div>

          {/* subtle inner border for depth */}
          <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/8" />
        </div>
      </div>
    </section>
  );
}

/* ---------- tiny inline icons (no external deps) ---------- */
function SparkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2 9.8 8.2 4 10l5.8 1.8L12 18l2.2-6.2L20 10l-5.8-1.8L12 2z" />
    </svg>
  );
}
function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden {...props}>
      <path d="M6.6 10.8a14.7 14.7 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3l3.5.9c.6.1 1 .7.9 1.3l-.5 2.6c-.1.5-.5.9-1 .9A17.7 17.7 0 0 1 3.4 4.6c0-.5.4-1 .9-1l2.6-.5c.6-.1 1.1.3 1.3.9l.9 3.5c.1.4 0 .8-.3 1.1l-2.2 2.2z" />
    </svg>
  );
}
function BoltIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden {...props}>
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
    </svg>
  );
}
