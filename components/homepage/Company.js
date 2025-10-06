"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/autoplay";

// Logos
import anz from "../../app/assets/company/1.webp";
import commonwealth from "../../app/assets/company/2.webp";
import creditcorp from "../../app/assets/company/3.webp";
import dodo from "../../app/assets/company/5.webp";
import flexirent from "../../app/assets/company/4.webp";
import gemoney from "../../app/assets/company/6.webp";

// Name + image pairs (good for alt/title)
const COMPANIES = [
  { src: anz, name: "WoolWorths" },
  { src: commonwealth, name: "Lendlease" },
  { src: creditcorp, name: "Fulton Hogan" },
  { src: dodo, name: "Worksafe" },
  { src: flexirent, name: "Coles Group" },
  { src: gemoney, name: "Australian Post" },
  { src: anz, name: "WoolWorths" },
  { src: commonwealth, name: "Lendlease" },
  { src: creditcorp, name: "Fulton Hogan" },
  { src: dodo, name: "Worksafe" },
  { src: flexirent, name: "Coles Group" },
  { src: gemoney, name: "Australian Post" },
];

export default function CompanyCarousel() {
  return (
    <section className="lg:py-16 py-8   bg-gradient-to-br from-amber-100 via-white to-orange-100 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading (requested styles) */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl xl:text-5xl">
            Companies  <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent">
                 We’ve Served
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 w-full h-3 bg-amber-200/40 -rotate-1 -z-0"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: true }}
                />
              </span>{" "}
            <br />
           
          </h2>
          <p className="mt-4 text-lg text-gray-800 max-w-3xl mx-auto">
            Some of the major organisations we’ve proudly partnered with
          </p>
        </div>

        {/* Carousel */}
        <Swiper
          modules={[Autoplay]}
          loop
          speed={1200}
          spaceBetween={40}
          slidesPerView={6}
          autoplay={{
            delay: 1800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 16 },
            480: { slidesPerView: 3, spaceBetween: 20 },
            640: { slidesPerView: 4, spaceBetween: 24 },
            768: { slidesPerView: 5, spaceBetween: 28 },
            1024: { slidesPerView: 6, spaceBetween: 32 },
            1280: { slidesPerView: 7, spaceBetween: 36 },
          }}
          className="py-4"
          aria-label="Australian company logos carousel"
        >
          {COMPANIES.map(({ src, name }, i) => (
            <SwiperSlide key={`${name}-${i}`}>
              <div className="flex items-center justify-center h-32 transition-all group">
                <div className="relative w-40 h-40 rounded-xl bg-white shadow-sm border border-blue-100 group-hover:shadow-md group-hover:border-blue-200 transition-all duration-300 flex items-center justify-center p-4">
                  <Image
                    src={src}
                    alt={`${name} logo`}
                    title={name}
                    width={120}
                    height={60}
                    className="object-contain opacity-100 transition-opacity duration-300 grayscale group-hover:grayscale-0"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Decorative dots */}
        <div className="flex justify-center mt-10">
          <div className="flex space-x-2" aria-hidden="true">
            {[0, 1, 2].map((n) => (
              <span
                key={n}
                className="w-2 h-2 inline-block bg-blue-300 rounded-full opacity-60"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
