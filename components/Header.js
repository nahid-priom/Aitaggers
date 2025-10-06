"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../app/assets/logo.png";
import { 
  Bars3Icon, 
  ChevronDownIcon, 
  XMarkIcon,
  HomeIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
  PlayCircleIcon,
  BuildingStorefrontIcon,
  PhoneIcon,
  SparklesIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  HeartIcon,
  CurrencyDollarIcon
} from "@heroicons/react/24/outline";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);
  const [openServices, setOpenServices] = useState(false);
  const [openIndustries, setOpenIndustries] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ABOUT_LINKS = [
    { label: "Our Story", href: "/about", icon: SparklesIcon },
    { label: "Team", href: "/team", icon: UserGroupIcon },
    { label: "Careers", href: "/careers", icon: ChartBarIcon },
  ];

  const SERVICES_LINKS = [
    { label: "Data Labeling", href: "/services/data-labeling", icon: WrenchScrewdriverIcon },
    { label: "Model Evaluation", href: "/services/model-evaluation", icon: ShieldCheckIcon },
    { label: "Content Moderation", href: "/services/content-moderation", icon: ShieldCheckIcon },
  ];

  const INDUSTRY_LINKS = [
    { label: "E-commerce", href: "/industries/ecommerce", icon: ShoppingBagIcon },
    { label: "Healthcare", href: "/industries/healthcare", icon: HeartIcon },
    { label: "Finance", href: "/industries/finance", icon: CurrencyDollarIcon },
  ];

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 " +
        (scrolled
          ? "bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-black/20 border-b border-white/10"
          : "bg-transparent lg:bg-slate-900/30 backdrop-blur-md")
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8 lg:py-4">
        {/* Logo with animation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={logo}
              alt="AITaggers"
              width={210}
              height={64}
              className="h-12 w-auto sm:h-14 lg:h-16"
              priority
            />
          </Link>
        </motion.div>

        {/* Desktop nav */}
        <nav className="hidden lg:block">
          <motion.ul 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-6 xl:gap-8 text-[15px] font-semibold text-slate-100"
          >
            <li>
              <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400 }}>
                <Link href="/" className="flex items-center gap-2 transition hover:text-white/90 px-3 py-2 rounded-lg hover:bg-white/5">
                  <HomeIcon className="h-4 w-4" />
                  Home
                </Link>
              </motion.div>
            </li>

            {/* About Us (dropdown) */}
            <li
              className="relative"
              onMouseEnter={() => setOpenAbout(true)}
              onMouseLeave={() => setOpenAbout(false)}
            >
              <motion.button
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="flex items-center gap-2 transition hover:text-white/90 px-3 py-2 rounded-lg hover:bg-white/5"
                aria-haspopup="menu"
                aria-expanded={openAbout}
              >
                <UserGroupIcon className="h-4 w-4" />
                About Us 
                <ChevronDownIcon className={"h-3 w-3 transition-transform duration-300 " + (openAbout ? "rotate-180" : "")} />
              </motion.button>
              <AnimatePresence>
                {openAbout && (
                  <Dropdown>
                    {ABOUT_LINKS.map((l) => (
                      <DropdownItem key={l.href} href={l.href} icon={l.icon}>
                        {l.label}
                      </DropdownItem>
                    ))}
                  </Dropdown>
                )}
              </AnimatePresence>
            </li>

            {/* Services (dropdown) */}
            <li
              className="relative"
              onMouseEnter={() => setOpenServices(true)}
              onMouseLeave={() => setOpenServices(false)}
            >
              <motion.button
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="flex items-center gap-2 transition hover:text-white/90 px-3 py-2 rounded-lg hover:bg-white/5"
                aria-haspopup="menu"
                aria-expanded={openServices}
              >
                <WrenchScrewdriverIcon className="h-4 w-4" />
                Services 
                <ChevronDownIcon className={"h-3 w-3 transition-transform duration-300 " + (openServices ? "rotate-180" : "")} />
              </motion.button>
              <AnimatePresence>
                {openServices && (
                  <Dropdown>
                    {SERVICES_LINKS.map((l) => (
                      <DropdownItem key={l.href} href={l.href} icon={l.icon}>
                        {l.label}
                      </DropdownItem>
                    ))}
                  </Dropdown>
                )}
              </AnimatePresence>
            </li>

            <li>
              <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400 }}>
                <Link href="/how-it-works" className="flex items-center gap-2 transition hover:text-white/90 px-3 py-2 rounded-lg hover:bg-white/5">
                  <PlayCircleIcon className="h-4 w-4" />
                  How It Works
                </Link>
              </motion.div>
            </li>

            {/* Industries (dropdown) */}
            <li
              className="relative"
              onMouseEnter={() => setOpenIndustries(true)}
              onMouseLeave={() => setOpenIndustries(false)}
            >
              <motion.button
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="flex items-center gap-2 transition hover:text-white/90 px-3 py-2 rounded-lg hover:bg-white/5"
                aria-haspopup="menu"
                aria-expanded={openIndustries}
              >
                <BuildingStorefrontIcon className="h-4 w-4" />
                Industries 
                <ChevronDownIcon className={"h-3 w-3 transition-transform duration-300 " + (openIndustries ? "rotate-180" : "")} />
              </motion.button>
              <AnimatePresence>
                {openIndustries && (
                  <Dropdown>
                    {INDUSTRY_LINKS.map((l) => (
                      <DropdownItem key={l.href} href={l.href} icon={l.icon}>
                        {l.label}
                      </DropdownItem>
                    ))}
                  </Dropdown>
                )}
              </AnimatePresence>
            </li>

            <li>
              <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400 }}>
                <Link href="/contact" className="flex items-center gap-2 transition hover:text-white/90 px-3 py-2 rounded-lg hover:bg-white/5">
                  <PhoneIcon className="h-4 w-4" />
                  Contact
                </Link>
              </motion.div>
            </li>
          </motion.ul>
        </nav>

       

        {/* Mobile toggle */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onClick={() => setOpen((s) => !s)}
          aria-label={open ? "Close menu" : "Open menu"}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-xl p-2.5 text-slate-100 ring-1 ring-white/10 backdrop-blur-sm lg:hidden"
        >
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden border-t border-white/10 bg-slate-900/95 backdrop-blur-xl"
          >
            <motion.ul 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="space-y-1 px-4 py-4 text-slate-100"
            >
              <MobileItem href="/" onClick={() => setOpen(false)} icon={HomeIcon}>
                Home
              </MobileItem>

              <MobileGroup
                label="About Us"
                items={ABOUT_LINKS}
                onChoose={() => setOpen(false)}
                icon={UserGroupIcon}
              />
              <MobileGroup
                label="Services"
                items={SERVICES_LINKS}
                onChoose={() => setOpen(false)}
                icon={WrenchScrewdriverIcon}
              />
              <MobileItem href="/how-it-works" onClick={() => setOpen(false)} icon={PlayCircleIcon}>
                How It Works
              </MobileItem>
              <MobileGroup
                label="Industries"
                items={INDUSTRY_LINKS}
                onChoose={() => setOpen(false)}
                icon={BuildingStorefrontIcon}
              />
              <MobileItem href="/contact" onClick={() => setOpen(false)} icon={PhoneIcon}>
                Contact
              </MobileItem>
              
              {/* Mobile CTA Button */}
              <motion.li 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-4"
              >
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25"
                >
                  Get Started
                </motion.button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------- helpers ---------- */

function Dropdown({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-white/10 bg-slate-900/95 p-2 shadow-2xl shadow-black/30 backdrop-blur-xl"
    >
      {children}
    </motion.div>
  );
}

function DropdownItem({ href, children, icon: Icon }) {
  return (
    <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400 }}>
      <Link
        href={href}
        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-100 transition hover:bg-white/5"
      >
        <Icon className="h-4 w-4 text-sky-400" />
        {children}
      </Link>
    </motion.div>
  );
}

function MobileItem({ href, onClick, children, icon: Icon }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <Link
        href={href}
        onClick={onClick}
        className="flex items-center gap-3 rounded-lg px-3 py-3 text-base transition hover:bg-white/5"
      >
        <Icon className="h-5 w-5 text-sky-400" />
        {children}
      </Link>
    </motion.li>
  );
}

function MobileGroup({ label, items, onChoose, icon: Icon }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <button
        className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base transition hover:bg-white/5"
        onClick={() => setOpen((s) => !s)}
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-sky-400" />
          {label}
        </div>
        <ChevronDownIcon className={"h-4 w-4 transition-transform duration-300 " + (open ? "rotate-180" : "")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="ml-6 mt-1 space-y-1 rounded-lg border-l-2 border-sky-500/30 pl-2"
          >
            {items.map((it) => (
              <motion.div
                key={it.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href={it.href}
                  onClick={onChoose}
                  className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                >
                  <it.icon className="h-4 w-4 text-sky-400" />
                  {it.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}