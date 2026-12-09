"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import {
  MENU_ITEMS,
  BUSINESS_INFO,
  buildWhatsAppLink,
} from "@/data/businessData";

type FilterCategory = "All" | "Signature Cakes" | "Pastries & Small Chops";

export default function MenuShowcase() {
  const [filter, setFilter] = useState<FilterCategory>("All");

  const visibleItems =
    filter === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="menu" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-widest text-plum-700 uppercase">
              Freshly Baked Daily
            </span>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold text-plum-950 sm:text-4xl">
              Our Cakes &amp; Pastries Menu
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(
              ["All", "Signature Cakes", "Pastries & Small Chops"] as FilterCategory[]
            ).map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  filter === category
                    ? "bg-plum-900 text-white"
                    : "bg-blush-100 text-plum-900 hover:bg-blush-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Product Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => {
            const msg = `Hello Awesome Cakes "N" More! I would like to order: *${item.name}*. Please share available sizes and pricing.`;
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-blush-200 bg-blush-50/40 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-blush-100">
                  <Image
  src={item.image}
  alt={item.name}
  fill
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  className="object-cover transition duration-300 group-hover:scale-105"
/>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-plum-950">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-plum-950/70">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppLink(BUSINESS_INFO.primaryWhatsApp, msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-plum-900 bg-white px-4 py-2 text-xs font-bold text-plum-900 transition hover:bg-plum-900 hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Order via WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}