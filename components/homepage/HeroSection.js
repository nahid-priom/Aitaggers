"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Exo_2 } from "next/font/google";
import HeroBg from "../../app/assets/hero.avif";
import HeroM from "../../app/assets/heromobile.jpg";

// Import Exo 2 font
const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  display: "swap",
});

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[80vh] lg:min-h-[100vh] overflow-hidden bg-slate-900 text-white">
      {/* Background Images with Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        {/* BG image for desktop/tablet */}
        <Image
          src={HeroBg}
          alt="Annotation services background"
          fill
          priority
          className="hidden object-cover sm:block"
        />

        {/* BG image for mobile only */}
        <Image
          src={HeroM}
          alt="Annotation services mobile background"
          fill
          priority
          className="object-cover sm:hidden"
        />
      </motion.div>

      {/* Content wrapper */}
      <div className="relative z-10 pt-4 mx-auto flex max-w-7xl flex-col lg:justify-center justify-around lg:gap-6 gap-32 px-4 sm:px-6 lg:px-8 min-h-[80vh] lg:min-h-[100vh] py-10">
        {/* Top text */}
        <div className="max-w-3xl text-center pt-8 lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: 0.2,
            }}
            className={`${exo2.className} text-[40px] sm:text-5xl md:text-6xl font-extrabold uppercase tracking-wide leading-[1.05]`}
          >
            Human-Powered <br />
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.4,
              }}
              className="text-blue-300"
            >
              AI Annotation
            </motion.span>{" "}
            <br />
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.6,
              }}
            >
              at Global Scale
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
            className="mt-5 max-w-xl text-base sm:text-lg text-slate-200"
          >
            Get a Fast, Free Quote on Annotation Services
          </motion.p>

          {/* Longer copy only for desktop */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
            className="mt-4 max-w-xl hidden lg:block text-base sm:text-lg text-slate-200"
          >
            Ready to accelerate your AI project? Buy image, medical, or
            multilingual annotation services today.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.2 }}
            className="mt-4 max-w-xl hidden lg:block text-sm sm:text-base text-slate-200"
          >
            Transparent pricing. 24-hour response. 99% accuracy guaranteed.
          </motion.p>
        </div>

        {/* Bottom button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 10,
            delay: 1.4,
          }}
          className="mt-8 flex justify-center lg:justify-start"
        >
          <motion.a
            href="#quote"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-7 py-3 text-lg font-semibold text-slate-900 shadow-lg shadow-sky-500/30 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Request a Quote
            <span aria-hidden>→</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
