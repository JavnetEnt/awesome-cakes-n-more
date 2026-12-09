import Image from "next/image";
import { Sparkles, GraduationCap, Cake } from "lucide-react";
import { TRAINING_PROGRAM } from "@/data/businessData";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-400 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            2027 Baking Academy Enrollment Open • Early Bird Ends Dec 29
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Bespoke Cakes, Hands-On Baking Mastery &amp;{" "}
            <span className="text-peach-400">Unforgettable Surprises.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-blush-100 sm:text-lg">
            From rich custom celebration cakes and golden small chops platters to
            curated birthday surprises and our intensive 10-week onsite cake
            academy—everything sweet starts here.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#training"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold text-plum-950 shadow-lg transition hover:bg-gold-400"
            >
              <GraduationCap className="h-5 w-5" />
              Register for 10-Week Training
            </a>
            <a
              href="#surprises"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Cake className="h-5 w-5" />
              Book a Cake or Surprise
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-8 sm:max-w-lg">
            <div>
              <p className="text-2xl font-extrabold text-gold-400">10 Weeks</p>
              <p className="text-xs text-blush-200">Onsite Practical Training</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-peach-400">17+ Items</p>
              <p className="text-xs text-blush-200">Cakes &amp; Pastries Taught</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">Certified</p>
              <p className="text-xs text-blush-200">Graduation Certificate</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md rounded-3xl border-4 border-white/15 bg-white/5 p-3 shadow-2xl backdrop-blur-sm">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
              <Image
  src="/images/trainingflyer.jpg"
  alt={TRAINING_PROGRAM.title}
  fill
  priority
  sizes="(max-width: 1024px) 100vw, 450px"
  className="object-cover"
/>
            </div>
            <div className="mt-3 flex items-center justify-between px-2 py-1 text-xs text-blush-100">
              <span>Cohort: {TRAINING_PROGRAM.dates}</span>
              <span className="font-bold text-gold-400">
                Early Bird: {TRAINING_PROGRAM.earlyBirdPrice}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}