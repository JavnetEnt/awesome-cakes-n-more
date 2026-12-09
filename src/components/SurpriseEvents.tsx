"use client";

import { useState } from "react";
import { Gift, PartyPopper, MessageCircle } from "lucide-react";
import {
  SURPRISE_PACKAGES,
  BUSINESS_INFO,
  buildWhatsAppLink,
} from "@/data/businessData";

export default function SurpriseEvents() {
  const [selectedPackage, setSelectedPackage] = useState(
    SURPRISE_PACKAGES[0].name
  );
  const [recipientName, setRecipientName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const surpriseMessage = `Hello Awesome Cakes "N" More! I want to plan a Special Surprise Event:\n\n• Package: ${selectedPackage}\n• Recipient Name: ${recipientName || "Not specified"}\n• Event Date: ${eventDate || "Not specified"}\n• Delivery/Setup Location: ${location || "Not specified"}\n• Custom Notes/Add-ons: ${notes || "None"}\n\nPlease let me know availability and payment details.`;

  return (
    <section id="surprises" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-plum-700 uppercase">
            <PartyPopper className="h-4 w-4" />
            Curated Moments
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-plum-950 sm:text-4xl">
            Special Surprise Events &amp; Gift Hampers
          </h2>
          <p className="mt-3 text-base text-plum-950/75">
            Make birthdays, proposals, and anniversaries unforgettable with
            bespoke cakes, balloon bouquets, luxury gift boxes, and live
            trumpet/saxophone serenades.
          </p>
        </div>

        {/* 3 Surprise Package Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SURPRISE_PACKAGES.map((pkg) => {
            const isSelected = selectedPackage === pkg.name;
            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg.name)}
                className={`cursor-pointer rounded-3xl border-2 p-7 transition ${
                  isSelected
                    ? "border-plum-900 bg-plum-900 text-white shadow-xl"
                    : "border-blush-200 bg-white text-plum-950 hover:border-plum-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      isSelected
                        ? "bg-gold-500 text-plum-950"
                        : "bg-blush-100 text-plum-900"
                    }`}
                  >
                    {pkg.idealFor}
                  </span>
                  <Gift
                    className={`h-5 w-5 ${
                      isSelected ? "text-gold-400" : "text-plum-700"
                    }`}
                  />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold">
                  {pkg.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isSelected ? "text-blush-100" : "text-plum-950/75"
                  }`}
                >
                  {pkg.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Surprise Booking Planner */}
        <div className="mt-10 rounded-3xl border border-blush-200 bg-white p-6 shadow-md sm:p-10">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-plum-950">
            Plan Your Surprise Setup
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-bold text-plum-900">
                Selected Package
              </label>
              <select
                value={selectedPackage}
                onChange={(e) => setSelectedPackage(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-3.5 py-3 text-sm text-plum-950 focus:border-plum-900 focus:outline-none"
              >
                {SURPRISE_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.name}>
                    {pkg.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-plum-900">
                Recipient&apos;s Name
              </label>
              <input
                type="text"
                placeholder="Who are we surprising?"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-3.5 py-3 text-sm text-plum-950 focus:border-plum-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-plum-900">
                Event Date
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-3.5 py-3 text-sm text-plum-950 focus:border-plum-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-plum-900">
                Delivery / Venue Area
              </label>
              <input
                type="text"
                placeholder="Area / Street / Landmark"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-3.5 py-3 text-sm text-plum-950 focus:border-plum-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label className="block text-xs font-bold text-plum-900">
                Special Requests (Cake inscription, colors, saxophonist, etc.)
              </label>
              <input
                type="text"
                placeholder="e.g. Purple & gold theme, Happy Birthday Tola, plus small chops"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-3.5 py-3 text-sm text-plum-950 focus:border-plum-900 focus:outline-none"
              />
            </div>

            <a
              href={buildWhatsAppLink(
                BUSINESS_INFO.primaryWhatsApp,
                surpriseMessage
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-plum-900 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-plum-800"
            >
              <MessageCircle className="h-4 w-4" />
              Send Surprise Brief on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}