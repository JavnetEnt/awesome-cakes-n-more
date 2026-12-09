"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Calendar,
  Award,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  Phone,
  Loader2,
} from "lucide-react";
import {
  TRAINING_PROGRAM,
  GALLERY_PHOTOS,
  BUSINESS_INFO,
  buildWhatsAppLink,
} from "@/data/businessData";

type TabKey = "baking" | "decorating" | "pastries";

export default function TrainingAcademy() {
  const [activeTab, setActiveTab] = useState<TabKey>("baking");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Complete Beginner");
  const [pricingTier, setPricingTier] = useState(
    `Early Bird (${TRAINING_PROGRAM.earlyBirdPrice} - Before Dec 29, 2026)`
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "baking", label: "1. Baking Class (9 Cakes)" },
    { key: "decorating", label: "2. Decorating Class" },
    { key: "pastries", label: "3. Pastries & Small Chops" },
  ];

  const registrationMessage = `Hello Awesome Cakes "N" More! I want to enroll in the 10-Weeks Onsite Baking & Cake Decorating Training (${TRAINING_PROGRAM.dates}).\n\n• Full Name: ${fullName}\n• Phone/WhatsApp: ${phone}\n• Skill Level: ${experienceLevel}\n• Selected Fee Tier: ${pricingTier}\n\nPlease share payment details to complete my registration.`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || submitting) return;

    setSubmitting(true);
    try {
      await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          experienceLevel,
          pricingTier,
        }),
      });
    } catch {
      // Fallback gracefully so user still reaches WhatsApp even if email API fails
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      window.open(
        buildWhatsAppLink(BUSINESS_INFO.primaryWhatsApp, registrationMessage),
        "_blank",
        "noopener,noreferrer"
      );
    }
  }

  return (
    <section id="training" className="bg-blush-100/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-plum-900 px-4 py-1 text-xs font-bold tracking-wider text-white uppercase">
            {TRAINING_PROGRAM.level}
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold text-plum-950 sm:text-4xl">
            {TRAINING_PROGRAM.title}
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-plum-900">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-xs">
              <Calendar className="h-4 w-4 text-plum-700" />
              Dates: {TRAINING_PROGRAM.dates}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-xs">
              <Award className="h-4 w-4 text-plum-700" />
              Certificate Awarded After Training
            </span>
          </div>
        </div>

        {/* Main 12-Column Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left 7 Columns: Course Outline + Gallery + Notes */}
          <div className="space-y-6 lg:col-span-7">
            {/* Interactive Course Outline Card */}
            <div className="rounded-3xl bg-plum-900 p-6 text-white shadow-xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold tracking-widest text-gold-400 uppercase">
                  Course Outline &amp; Modules
                </h3>
                <span className="text-xs text-blush-200">
                  100% Practical Onsite Sessions
                </span>
              </div>

              {/* Module Tabs */}
              <div className="mt-4 flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      activeTab === tab.key
                        ? "bg-gold-500 text-plum-950 shadow-sm"
                        : "bg-white/10 text-blush-100 hover:bg-white/20"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Active Module Checklist */}
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {TRAINING_PROGRAM.curriculum[activeTab].map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 rounded-xl bg-white/5 p-3 text-sm text-blush-50"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Classroom & Student Work Photo Grid */}
            <div>
              <h4 className="mb-3 text-xs font-bold tracking-widest text-plum-900 uppercase">
                Inside Our Training Studio &amp; Student Practicals
              </h4>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {GALLERY_PHOTOS.map((photo) => (
                  <div
                    key={photo.src}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-blush-200 bg-white shadow-sm"
                  >
                    <Image
  src={photo.src}
  alt={photo.caption}
  fill
  sizes="(max-width: 768px) 50vw, 350px"
  className="object-cover transition duration-300 group-hover:scale-105"
/>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-950/90 via-plum-950/50 to-transparent p-3">
                      <p className="text-[11px] leading-snug font-medium text-white">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Important Student Notes */}
            <div className="rounded-2xl border border-blush-200 bg-white p-5 shadow-xs">
              <h4 className="flex items-center gap-2 text-xs font-bold tracking-wider text-plum-900 uppercase">
                <AlertCircle className="h-4 w-4 text-plum-700" />
                Important Student Note
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-plum-950/80">
                {TRAINING_PROGRAM.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum-900" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 5 Columns: Pricing Cards + Registration Form */}
          <div className="space-y-6 lg:col-span-5">
            {/* Early Bird vs Standard Tuition Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border-2 border-gold-500 bg-gradient-to-br from-gold-400 to-gold-500 p-4 text-plum-950 shadow-md">
                <span className="text-[11px] font-extrabold tracking-wider uppercase">
                  Early Bird
                </span>
                <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold sm:text-3xl">
                  {TRAINING_PROGRAM.earlyBirdPrice}
                </p>
                <p className="mt-1.5 text-[11px] leading-tight font-bold">
                  Deadline: {TRAINING_PROGRAM.earlyBirdDeadline}
                </p>
              </div>

              <div className="rounded-2xl bg-plum-950 p-4 text-white shadow-md">
                <span className="text-[11px] font-extrabold tracking-wider text-blush-200 uppercase">
                  Standard Price
                </span>
                <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-gold-400 sm:text-3xl">
                  {TRAINING_PROGRAM.standardPrice}
                </p>
                <p className="mt-1.5 text-[11px] leading-tight text-blush-200">
                  Applies after Dec 29, 2026
                </p>
              </div>
            </div>

            {/* Registration Form Card */}
            <div className="rounded-3xl border border-blush-200 bg-white p-6 shadow-lg sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-plum-950">
                Book Your Spot
              </h3>
              <p className="mt-1.5 text-sm text-plum-950/70">
                Complete the registration form below. Your details will be
                logged and you&apos;ll be connected via WhatsApp/Call to receive
                account details for payment.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-xs font-bold text-plum-900"
                  >
                    Full Name *
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-4 py-3 text-sm text-plum-950 focus:border-plum-900 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="student-phone"
                    className="block text-xs font-bold text-plum-900"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="student-phone"
                    type="tel"
                    required
                    placeholder="e.g. 08012345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-4 py-3 text-sm text-plum-950 focus:border-plum-900 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="experience-level"
                    className="block text-xs font-bold text-plum-900"
                  >
                    Current Baking Experience
                  </label>
                  <select
                    id="experience-level"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-4 py-3 text-sm text-plum-950 focus:border-plum-900 focus:bg-white focus:outline-none"
                  >
                    <option>Complete Beginner</option>
                    <option>Home Baker (Want to Master Decorating)</option>
                    <option>Intermediate Baker</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pricing-tier"
                    className="block text-xs font-bold text-plum-900"
                  >
                    Fee Tier
                  </label>
                  <select
                    id="pricing-tier"
                    value={pricingTier}
                    onChange={(e) => setPricingTier(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-blush-200 bg-blush-50/50 px-4 py-3 text-sm text-plum-950 focus:border-plum-900 focus:bg-white focus:outline-none"
                  >
                    <option>
                      Early Bird ({TRAINING_PROGRAM.earlyBirdPrice} - Before
                      Dec 29, 2026)
                    </option>
                    <option>
                      Standard Price ({TRAINING_PROGRAM.standardPrice})
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-extrabold text-plum-950 shadow-md transition hover:bg-gold-400 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving Registration...
                    </>
                  ) : (
                    <>
                      <MessageCircle className="h-4 w-4" />
                      Register &amp; Contact to Pay
                    </>
                  )}
                </button>
              </form>

              {/* Post-Submission Direct Contact Fallback */}
              {submitted && (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-950">
                  <p className="font-bold">
                    Registration recorded for {fullName}!
                  </p>
                  <p className="mt-1 leading-relaxed">
                    Use either line below to confirm your tuition payment and
                    secure your seat:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppLink(
                        BUSINESS_INFO.primaryWhatsApp,
                        registrationMessage
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-plum-900 px-3 py-2 font-bold text-white hover:bg-plum-800"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp {BUSINESS_INFO.primaryPhone}
                    </a>
                    <a
                      href={`tel:${BUSINESS_INFO.secondaryPhone}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-plum-900 bg-white px-3 py-2 font-bold text-plum-900 hover:bg-blush-50"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call {BUSINESS_INFO.secondaryPhone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}