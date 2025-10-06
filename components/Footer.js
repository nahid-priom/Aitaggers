"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/app/assets/logo.png";

export default function Footer() {
  /** ===== AITaggers Services ===== */
  const ALL_SERVICES = [
    { slug: "/services/image-annotation", label: "Image Annotation" },
    { slug: "/services/medical-annotation", label: "Medical Annotation" },
    { slug: "/services/multilingual-labeling", label: "Multilingual Labeling" },
    { slug: "/services/data-qa-cleaning", label: "Data QA & Cleaning" },
    // extras shown only when expanded
    { slug: "/services/video-annotation", label: "Video Annotation" },
    { slug: "/services/audio-transcription", label: "Audio Transcription" },
    { slug: "/services/document-labeling", label: "Document Labeling" },
    { slug: "/services/llm-data-generation", label: "LLM Data Generation" },
  ];

  const TOP_COUNT = 4;
  const { topServices, restServices } = useMemo(
    () => ({
      topServices: ALL_SERVICES.slice(0, TOP_COUNT),
      restServices: ALL_SERVICES.slice(TOP_COUNT),
    }),
    []
  );
  const [showAll, setShowAll] = useState(false);

  /** ===== Industries We Serve ===== */
  const industries = [
    "Healthcare & Medical",
    "Autonomous Vehicles & Transportation",
    "Agriculture & Drone Imaging",
    "Retail & E-Commerce",
    "Construction & Infrastructure",
    "Security & Surveillance",
    "EdTech & Language Learning",
    "Aerospace & Defence",
    "University & Research Centers",
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-200">
      {/* Top accent */}
      <div className="h-1 w-full bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500" />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        {/* ===== Main Grid ===== */}
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" aria-label="AITaggers Home" className="inline-block">
              <div className="relative">
                <Image
                  src={logo}
                  alt="AITaggers"
                  width={260}
                  height={84}
                  className="h-14 w-auto object-contain"
                  priority
                />
                <div className="absolute -bottom-2 left-0 h-1 w-20 rounded-full bg-sky-400" />
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-400">
              <span className="font-semibold text-white">AITaggers</span> — Your trusted
              partner in <span className="text-sky-300">Global AI Training Data</span>.
              We deliver secure, accurate and scalable human-in-the-loop annotation.
            </p>

            {/* Quick contacts */}
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
                <a
                  href="mailto:info@aitaggers.com"
                  className="transition-colors hover:text-white"
                >
                  info@aitaggers.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-sky-400/70" />
                <a
                  href="https://wa.me/61417460236"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp: +61 417 460 236
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-indigo-400/70" />
                <span className="text-slate-400">
                  AI Taggers Pty Ltd, Level 15, 123 Pitt Street, Sydney NSW 2000
                </span>
              </div>
            </div>
          </div>

          {/* Services (Top + View more) */}
          <div>
            <h4 className="relative mb-6 text-lg font-bold text-white">
              Services
              <span className="absolute -bottom-2 left-0 h-0.5 w-12 rounded-full bg-sky-400" />
            </h4>
            <ul className="space-y-3">
              {topServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={s.slug}
                    className="group flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400/70 opacity-0 transition-opacity group-hover:opacity-100" />
                    {s.label}
                  </Link>
                </li>
              ))}
              {restServices.length > 0 && (
                <li>
                  <button
                    type="button"
                    aria-expanded={showAll}
                    onClick={() => setShowAll((v) => !v)}
                    className="text-sm font-semibold text-sky-300 transition-colors hover:text-cyan-200"
                  >
                    {showAll ? "Hide extra services" : "View more services"}
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="relative mb-6 text-lg font-bold text-white">
              Industries We Serve
              <span className="absolute -bottom-2 left-0 h-0.5 w-12 rounded-full bg-sky-400" />
            </h4>
            <ul className="space-y-3">
              {industries.map((name) => (
                <li key={name} className="text-sm text-slate-400">
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-indigo-400/70" />
                  {name}
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance / Trust */}
          <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-6">
            <h4 className="mb-4 text-lg font-bold text-white">Compliance & Trust</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-emerald-500" /> GDPR & HIPAA
                Compliant
              </li>
              <li className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-sky-500" /> ISO-aligned Workflows
              </li>
              <li className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-indigo-500" /> Secure NDAs &
                Access Controls
              </li>
              <li className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-cyan-400" /> Human-in-the-Loop
                QA
              </li>
            </ul>
          </div>

          {/* Expanded services row */}
          {showAll && restServices.length > 0 && (
            <div className="col-span-full rounded-xl border border-slate-800 bg-slate-800/40 p-4">
              <div className="flex flex-wrap gap-3">
                {restServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.slug}
                    className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-sm text-slate-300 transition hover:border-sky-400 hover:text-white"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ===== Bottom Bar ===== */}
        <div className="mt-16 border-t border-slate-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} AI Taggers Pty Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="text-slate-500 hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-slate-500 hover:text-white">
                Terms of Service
              </Link>
              <Link href="/security" className="text-slate-500 hover:text-white">
                Security
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
