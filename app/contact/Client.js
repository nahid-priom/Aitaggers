"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
};

const slideInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
};

const slideInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
};

// Animated component wrapper
function AnimatedSection({ children, className = "" }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={inView ? "animate" : "initial"}
      variants={fadeInUp}
      transition={{ duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ContactPage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 text-white overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-amber-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-yellow-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-500"></div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-6 py-8 lg:py-16 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
              Get In Touch
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight"
            >
              Contact{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                Line Marking Australia
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-slate-200"
            >
              Ready to assist with your line marking projects. Reach out today for a consultation or free quote.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info + Form Section */}
      <section className="mx-auto max-w-7xl px-6 py-8 lg:py-16 lg:px-8">
        <div className="grid gap-4 lg:gap-16 lg:grid-cols-2 lg:items-start">
          {/* Left: Contact Information */}
          <AnimatedSection className="space-y-8">
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Get In Touch</h2>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="h-1 w-20 bg-gradient-to-r from-amber-500 to-orange-500 mt-4 rounded-full"
              ></motion.div>
              <p className="mt-6 text-slate-700 text-base sm:text-lg leading-relaxed">
                Our expert team is ready to assist with all your line marking needs. Contact us through any of these channels for fast, professional service.
              </p>
            </motion.div>
            
            <motion.div 
              variants={staggerContainer}
              className="space-y-6"
            >
              {[
                {
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  title: "Call Us",
                  content: (
                    <>
                      <p className="text-lg font-semibold text-slate-900">1800 861 411</p>
                      <p className="text-slate-600">0417 460 236</p>
                    </>
                  )
                },
                {
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  title: "Email Us",
                  content: (
                    <p className="text-lg font-semibold text-slate-900 break-all">
                      info@linemarkingaustralia.com.au
                    </p>
                  )
                },
                {
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  title: "Visit Us",
                  content: (
                    <p className="text-slate-600 leading-relaxed">
                      Level 3 Unit 31, 240 Plenty Rd,<br />
                      Bundoora VIC 3083, Australia
                    </p>
                  )
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  whileHover={{ x: 10 }}
                  className="flex items-start group cursor-pointer"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex-shrink-0 h-14 w-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mr-5 text-white shadow-lg group-hover:shadow-xl transition-all"
                  >
                    {item.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900 group-hover:text-amber-600 transition-colors">
                      {item.title}
                    </h3>
                    <div className="mt-2">
                      {item.content}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Service Areas */}
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-6 border border-amber-200"
            >
              <h4 className="text-lg font-semibold text-slate-900 mb-4">Service Areas</h4>
              <div className="grid grid-cols-2 gap-2 text-sm text-slate-700">
                {["Victoria", "New South Wales", "Queensland", "Western Australia", "South Australia", "Tasmania", "ACT", "Northern Territory"].map((state) => (
                  <div key={state} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-amber-500"></div>
                    {state}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Right: Contact Form */}
          <AnimatedSection>
            <motion.div
              variants={scaleIn}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl blur opacity-25"></div>
              <div className="relative rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 lg:p-6">
                <motion.h3 
                  variants={fadeInUp}
                  className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2"
                >
                  Send us a message
                </motion.h3>
                <motion.p
                  variants={fadeInUp}
                  className="text-slate-600 mb-8"
                >
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </motion.p>
                
                <motion.form 
                  variants={staggerContainer}
                  className="space-y-6"
                >
                  <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Name *</label>
                      <motion.input 
                        whileFocus={{ scale: 1.02 }}
                        type="text" 
                        required 
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Email *</label>
                      <motion.input 
                        whileFocus={{ scale: 1.02 }}
                        type="email" 
                        required 
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm" 
                      />
                    </div>
                  </motion.div>
                  
                  <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Phone *</label>
                      <motion.input 
                        whileFocus={{ scale: 1.02 }}
                        type="tel" 
                        required 
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Suburb</label>
                      <motion.input 
                        whileFocus={{ scale: 1.02 }}
                        type="text" 
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm" 
                      />
                    </div>
                  </motion.div>
                  
                  <motion.div variants={fadeInUp}>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">State</label>
                    <motion.select 
                      whileFocus={{ scale: 1.02 }}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm"
                    >
                      <option value="">Select a state</option>
                      <option value="VIC">Victoria</option>
                      <option value="NSW">New South Wales</option>
                      <option value="QLD">Queensland</option>
                      <option value="WA">Western Australia</option>
                      <option value="SA">South Australia</option>
                      <option value="TAS">Tasmania</option>
                      <option value="ACT">Australian Capital Territory</option>
                      <option value="NT">Northern Territory</option>
                    </motion.select>
                  </motion.div>
                  
                  <motion.div variants={fadeInUp}>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Message *</label>
                    <motion.textarea 
                      whileFocus={{ scale: 1.02 }}
                      rows={5} 
                      required 
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm resize-none" 
                    />
                  </motion.div>
                  
                  <motion.button 
                    variants={fadeInUp}
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                    }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" 
                    className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 font-semibold text-white shadow-lg transition-all focus:outline-none focus:ring-4 focus:ring-amber-300 hover:shadow-xl"
                  >
                    Send Message
                  </motion.button>
                </motion.form>

                <motion.p
                  variants={fadeInUp}
                  className="text-center text-slate-500 text-sm mt-6"
                >
                  We respect your privacy and never share your information
                </motion.p>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Contact Banner */}
      <AnimatedSection className="bg-gradient-to-r from-slate-900 to-slate-800 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            className="flex flex-col items-center text-center"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold"
            >
              Ready to start your project?
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="mt-4 text-lg text-slate-300 max-w-3xl leading-relaxed"
            >
              Contact us today for a free consultation and quote. Our team of experts is ready to assist with all your line marking needs across Australia.
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="mt-8 flex flex-wrap justify-center gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:1800861411"
                className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-4 font-semibold text-slate-900 transition-all hover:shadow-2xl flex items-center shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call 1800 861 411
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:info@linemarkingaustralia.com.au"
                className="rounded-xl border border-slate-600 px-8 py-4 font-semibold transition-all hover:border-amber-400 hover:text-amber-300 flex items-center hover:shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Us
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>

      <Footer />
    </main>
  );
}