"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Maximize2, LayoutGrid } from "lucide-react";
import { APARTMENTS } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "./Reveal";

interface ApartmentCatalogProps {
  compact?: boolean;
}

export function ApartmentCatalog({ compact = false }: ApartmentCatalogProps) {
  const { lang, t } = useLanguage();
  const [roomFilter, setRoomFilter] = useState<"all" | 2 | 3>("all");

  const filtered = APARTMENTS.filter((apt) =>
    roomFilter === "all" ? true : apt.rooms === roomFilter
  );

  return (
    <section className={compact ? "py-20 bg-[#F5F6F8]" : "py-16 bg-[#F5F6F8]"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#B99A5B] uppercase mb-3">
              {t.apartments.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101D4B] tracking-[0.04em]">
              {t.apartments.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#17213B]/75">
              {t.apartments.subtitle}
            </p>
          </div>

          {/* Room Filter */}
          <div className="flex items-center border border-[#101D4B]/20 bg-white self-start md:self-auto">
            {(
              [
                { value: "all", label: t.apartments.filterAll },
                { value: 2, label: t.apartments.filter2Room },
                { value: 3, label: t.apartments.filter3Room },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setRoomFilter(opt.value)}
                className={`px-4 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                  roomFilter === opt.value
                    ? "bg-[#101D4B] text-white"
                    : "text-[#17213B] hover:bg-[#F5F6F8]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((apt, idx) => (
            <Reveal key={apt.id} delayMs={idx * 60}>
              <article className="group flex h-full flex-col bg-white border border-[#C8CDD8]/60 transition-all duration-300 hover:border-[#101D4B] hover:shadow-lg">
                {/* Floor plan thumbnail — object-contain preserves exact drawing */}
                <Link
                  href={`/apartments/${apt.id}`}
                  className="relative block aspect-[4/3] w-full bg-white p-4 border-b border-[#C8CDD8]/40 overflow-hidden"
                >
                  <Image
                    src={apt.floorPlanImage}
                    alt={`${t.apartments.typePrefix} ${apt.code} - ${apt.area} m²`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 bg-[#101D4B] px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-white">
                    {t.apartments.typePrefix} {apt.code}
                  </span>
                </Link>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#C8CDD8]/40 pb-4">
                    <div>
                      <span className="font-editorial text-3xl font-semibold text-[#101D4B]">
                        {apt.area.toFixed(2)}
                      </span>
                      <span className="ml-1 text-sm font-medium text-[#17213B]/70">
                        м²
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#B99A5B]">
                      <LayoutGrid className="h-3.5 w-3.5" />
                      <span>
                        {apt.rooms} {t.apartments.roomsUnit}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#17213B]/80 flex-1">
                    {apt.summary[lang]}
                  </p>

                  {apt.windowDirection && (
                    <div className="mt-4 flex items-center gap-2 text-xs text-[#101D4B]/80">
                      <Compass className="h-3.5 w-3.5 text-[#B99A5B] shrink-0" />
                      <span>{apt.windowDirection[lang]}</span>
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-[#C8CDD8]/40 flex items-center justify-between">
                    <Link
                      href={`/apartments/${apt.id}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#101D4B] uppercase group-hover:text-[#B99A5B] transition-colors"
                    >
                      <span>{t.apartments.viewDetails}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href={`/apartments/${apt.id}`}
                      aria-label={t.apartments.fullscreen}
                      className="text-[#17213B]/50 hover:text-[#101D4B] transition-colors"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
