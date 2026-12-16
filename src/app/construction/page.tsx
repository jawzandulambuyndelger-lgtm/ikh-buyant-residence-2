"use client";

import React from "react";
import Image from "next/image";
import { Building2, Calendar, HardHat } from "lucide-react";
import { PROJECT_CONFIG, PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export default function ConstructionPage() {
  const { lang, t } = useLanguage();
  const progress = PROJECT_CONFIG.constructionProgress;

  return (
    <>
      <PageHeader
        eyebrow={t.construction.eyebrow}
        title={t.construction.title}
        subtitle={t.construction.subtitle}
        backgroundImage={PROJECT_IMAGES.exteriorDay}
      />

      {/* Status Summary & Handover Banner */}
      <section className="py-12 bg-[#101D4B] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#B99A5B] uppercase">
              <Calendar className="h-4 w-4" />
              <span>
                {t.construction.updatedBadge}: {progress.lastUpdated[lang]}
              </span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#C8CDD8]">
              {progress.summary[lang]}
            </p>
          </div>

          <div className="border border-[#B99A5B]/50 bg-[#08142F] px-6 py-4 shrink-0">
            <div className="text-[11px] font-semibold tracking-[0.16em] text-[#B99A5B] uppercase">
              {t.construction.handoverBannerTitle}
            </div>
            <div className="mt-1 font-editorial text-2xl font-semibold text-white">
              {t.construction.handoverBannerValue}
            </div>
          </div>
        </div>
      </section>

      {/* 7 Blocks Grid */}
      <section className="py-20 bg-[#F5F6F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em] mb-10">
            {t.construction.blocksHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {progress.blocks.map((block, idx) => {
              const isActive =
                block.statusKey === "ongoing_fourth_floor" ||
                block.statusKey === "ongoing_second_floor";
              return (
                <Reveal key={block.blockNumber} delayMs={idx * 50}>
                  <div
                    className={`h-full bg-white border p-6 flex flex-col justify-between ${
                      isActive ? "border-[#101D4B] shadow-sm" : "border-[#C8CDD8]/70"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2.5">
                          <Building2 className="h-5 w-5 text-[#B99A5B]" />
                          <h3 className="font-editorial text-2xl font-semibold text-[#101D4B]">
                            {t.construction.blockLabel} {block.blockNumber}
                          </h3>
                        </div>
                        <span className="text-xs font-medium text-[#17213B]/65">
                          {t.construction.floorsLabel}
                        </span>
                      </div>

                      <div className="mb-4 flex flex-wrap gap-2">
                        {block.bookingLabel && (
                          <span className="inline-flex items-center px-3 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase bg-[#B99A5B] text-[#08142F]">
                            {block.bookingLabel[lang]}
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase ${
                            isActive
                              ? "bg-[#101D4B] text-white"
                              : "bg-[#F5F6F8] text-[#17213B] border border-[#C8CDD8]"
                          }`}
                        >
                          {isActive && <HardHat className="h-3.5 w-3.5 text-[#B99A5B]" />}
                          <span>{block.statusLabel[lang]}</span>
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#17213B]/80">
                        {block.note[lang]}
                      </p>
                    </div>

                    {block.handoverNote && (
                      <div className="mt-6 pt-4 border-t border-[#C8CDD8]/40 text-xs text-[#17213B]/70">
                        {block.handoverNote[lang]}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white border-t border-[#C8CDD8]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em] mb-12">
            {t.construction.timelineTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.construction.timeline.map((item, idx) => (
              <div
                key={idx}
                className="border-t-2 border-[#B99A5B] pt-6 space-y-3"
              >
                <div className="text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase">
                  {item.phase}
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#101D4B]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#17213B]/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Visuals */}
      <section className="py-20 bg-[#F5F6F8] border-t border-[#C8CDD8]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em] mb-10">
            {t.construction.galleryTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative aspect-[4/3] bg-white border border-[#C8CDD8]/70 overflow-hidden">
              <Image
                src={PROJECT_IMAGES.heroAerial}
                alt={PROJECT_CONFIG.name[lang]}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] bg-white border border-[#C8CDD8]/70 overflow-hidden">
              <Image
                src={PROJECT_IMAGES.exteriorDusk}
                alt={PROJECT_CONFIG.name[lang]}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
