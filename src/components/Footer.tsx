import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppLink } from "@/data/businessData";

export default function Footer() {
  return (
    <footer id="contact" className="bg-plum-950 text-blush-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
        <div>
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-gold-400 bg-black shadow-md">
                <Image
  src="/images/logo.png"
  alt={BUSINESS_INFO.name}
  fill
  sizes="80px"
  className="object-contain"
/>
              </div>
              <div>
                <span className="block font-[family-name:var(--font-display)] text-2xl font-extrabold text-white">
                  AWESOME
                </span>
                <span className="mt-1 inline-block rounded-full bg-plum-800 px-3 py-0.5 text-xs font-semibold text-blush-100">
                  Cakes &ldquo;N&rdquo; More
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-blush-200">
              Artisanal cakes, fresh pastries, small chops, 10-week onsite
              baking &amp; cake decorating training, and bespoke surprise event
              experiences.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest text-gold-400 uppercase">
              Enquiries, Orders &amp; Payments
            </h4>
            <p className="mt-3 text-sm text-blush-200">
              Call or WhatsApp directly to confirm cake orders, surprise
              bookings, or training tuition payment:
            </p>
            <div className="mt-4 space-y-2.5 text-sm font-semibold text-white">
              <a
                href={`tel:${BUSINESS_INFO.primaryPhone}`}
                className="flex items-center gap-2 hover:text-gold-400"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                {BUSINESS_INFO.primaryPhone}
              </a>
              <a
                href={`tel:${BUSINESS_INFO.secondaryPhone}`}
                className="flex items-center gap-2 hover:text-gold-400"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                {BUSINESS_INFO.secondaryPhone}
              </a>
              <a
                href={buildWhatsAppLink(
                  BUSINESS_INFO.primaryWhatsApp,
                  'Hello Awesome Cakes "N" More! I have an inquiry.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-1 text-gold-400 hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest text-gold-400 uppercase">
              Follow Our Creations
            </h4>
            <p className="mt-3 text-sm text-blush-200">
              See our latest cakes, student practicals, and surprise setups on
              Facebook &amp; Instagram:
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Instagram: {BUSINESS_INFO.handle}
              </a>
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Facebook: {BUSINESS_INFO.handle}
              </a>
            </div>
          </div>
        </div>

       <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-blush-200/70">
          © 2026 {BUSINESS_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}