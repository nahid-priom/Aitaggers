"use client";

import { motion } from "framer-motion";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Nina Wellington",
      role: "Marketing Agency Owner",
      quote:
        "I joined the 'AI in Business' course, and it completely changed the way I run my marketing agency. With AI-driven analytics, I can now fine-tune our campaigns, resulting in a remarkable 40% boost in ROI for my clients. This course was a game-changer for my business.",
      avatar: "NW",
    },
    {
      name: "Charlie Miller",
      role: "E-commerce Director",
      quote:
        "I work in e-commerce, and the 'AI in Business' course has been a game-changer. By applying AI algorithms for personalized product recommendations and targeted marketing, we witnessed a remarkable 20% surge in sales within the first quarter. Highly recommend this course!",
      avatar: "CM",
    },
    {
      name: "Carl Johnson",
      role: "CEO of a Tech Startup",
      quote:
        "Embracing AI through the 'AI in Business' course has been transformative. From enhancing our customer support with AI-driven chatbots to implementing predictive analytics for strategic decision-making, our company's growth has skyrocketed by 40% in just 6 months!",
      avatar: "CJ",
    },
    {
      name: "John Grade",
      role: "Retail Store Owner",
      quote:
        "I'm a retail store owner, and taking the 'AI in Business' course was the best decision I made. After implementing AI for inventory management and customer preferences analysis, sales shot up by 25%. It's been a real business and mindset booster, thanks to this course.",
      avatar: "JG",
    },
  ];

  const loop = [...testimonials, ...testimonials];

  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white">
      <div className="px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide">
            Trusted by <span className="text-sky-300">Leading AI Teams</span>
          </h2>

          <p className="mt-4 text-slate-300">
            See what our clients say about our annotation services
          </p>
        </div>

        <Marquee>
          {loop.map((t, i) => (
            <Card key={`${t.name}-${i}`} t={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* -------- marquee -------- */
function Marquee({ children }) {
  return (
    <div className="group relative mt-12 overflow-hidden">
      <motion.div
        className="flex w-max gap-8"
        initial={{ x: 0 }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 70, ease: "linear", repeat: Infinity }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* -------- card with glossy gradient border -------- */
function Card({ t }) {
  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="relative w-[90vw] sm:w-[400px] lg:w-[500px] shrink-0 h-[250px]" // Added fixed height
    >
      {/* Glossy Gradient Border */}
      <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-blue-400/60 via-sky-300/50 to-purple-400/60 backdrop-blur-sm shadow-[0_0_30px_rgba(56,189,248,0.3)] h-full">
        {" "}
        {/* Added h-full */}
        {/* Inner card */}
        <div className="rounded-2xl bg-slate-900/95 p-6 sm:p-7 backdrop-blur-sm border border-white/5 h-full flex flex-col">
          {" "}
          {/* Added h-full and flex-col */}
          {/* header */}
          <div className="flex items-center gap-4">
            <Avatar initials={t.avatar} />
            <div>
              <h3 className="text-[15px] sm:text-base font-extrabold uppercase tracking-wide text-white">
                {t.name}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                {t.role}
              </p>
            </div>
          </div>
          {/* quote - flex-grow to take remaining space */}
          <p className="mt-4 text-[13.5px] sm:text-[14.5px] leading-relaxed text-slate-200 flex-grow">
            “{t.quote}”
          </p>
        </div>
      </div>
    </motion.article>
  );
}

/* -------- avatar -------- */
function Avatar({ initials }) {
  return (
    <div className="relative">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-blue-500 text-white ring-2 ring-white/20 shadow-lg z-10 relative">
        <span className="text-sm font-bold">{initials}</span>
      </div>
      {/* Avatar glow */}
      <div className="absolute inset-0 rounded-full bg-sky-400/30 blur-sm" />
    </div>
  );
}
