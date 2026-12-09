"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/businessData";

const NAV_LINKS = [
  { label: "Cakes & Pastries", href: "#menu" },
  { label: "10-Week Training", href: "#training" },
  { label: "Surprise Events", href: "#surprises" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-blush-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo + Wordmark */}
        <a href="#" className="flex shrink-0 items-center gap-3">
          <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-plum-900 bg-black shadow-xs">
            <Image
              src="/images/logo.png"
              alt={BUSINESS_INFO.name}
              fill
              sizes="64px"
              className="scale-[2.15] object-cover"
            />
          </div>
          <div className="shrink-0">
            <span className="block font-[family-name:var(--font-display)] text-lg font-extrabold leading-none tracking-tight text-plum-900 sm:text-xl">
              AWESOME
            </span>
            <span className="mt-1 inline-block whitespace-nowrap rounded-full bg-plum-800 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              Cakes &ldquo;N&rdquo; More
            </span>
          </div>
        </a>

        {/* Desktop Nav Links (Single-Line, No Wrapping) */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-plum-950 transition hover:text-plum-700"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#training"
            className="shrink-0 whitespace-nowrap rounded-full bg-plum-900 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-plum-800"
          >
            Enroll for Jan 2027
          </a>
        </nav>

        {/* Mobile / Tablet Hamburger Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="rounded-lg p-2 text-plum-900 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {open && (
        <div className="border-t border-blush-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-plum-900 hover:bg-blush-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${BUSINESS_INFO.primaryPhone}`}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-plum-900 px-4 py-3 text-sm font-bold text-white"
            >
              <Phone className="h-4 w-4" /> Call {BUSINESS_INFO.primaryPhone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}