"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROJECT_CONFIG, PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { PageHeader } from "@/components/PageHeader";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";

export default function AboutPage() {
  const { lang, t } = useLanguage();

  const specs = [
    { label: t.about.developerLabel, value: PROJECT_CONFIG.developer[lang] },
    { label: t.about.locationLabel, value: PROJECT_CONFIG.address[lang] },
    {
      label: t.about.landAreaLabel,
      value: `${PROJECT_CONFIG.stats.landAreaSqm.toLocaleString("en-US")} м²`,
    },
    {
      label: t.about.blocksLabel,
      value: `${PROJECT_CONFIG.stats.blocks} ${t.about.blocksUnit}`,
    },
    {
      label: t.about.floorsLabel,
      value: `${PROJECT_CONFIG.stats.floors} ${t.about.floorsUnit}`,
    },
    {
      label: t.about.apartmentsLabel,
      value: `${PROJECT_CONFIG.stats.apartments} ${t.about.apartmentsUnit}`,
    },
    { label: t.about.perFloorLabel, value: t.about.perFloorValue },
    {
      label: t.about.constructionLabel,
      value: PROJECT_CONFIG.stats.constructionType[lang],
    },
    {
      label: t.about.handoverLabel,
      value: PROJECT_CONFIG.stats.handoverFirstTwoBlocks[lang],
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.description}
        backgroundImage={PROJECT_IMAGES.exteriorDusk}
      />

      {/* Editorial Overview */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="relative h-20 w-20 overflow-hidden border border-[#B99A5B]/50">
                <Image
                  src={PROJECT_IMAGES.logoGold}
                  alt={PROJECT_CONFIG.name[lang]}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em]">
                {t.about.architectureTitle}
              </h2>
              <p className="text-base leading-relaxed text-[#17213B]/80">
                {t.about.description}
              </p>
              <p className="text-sm leading-relaxed text-[#17213B]/75">
                {t.about.architectureBody}
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/apartments"
                  className="inline-flex items-center gap-2 bg-[#101D4B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#08142F] transition-colors"
                >
                  <span>{t.about.viewApartmentsCta}</span>
                  <ArrowRight className="h-4 w-4 text-[#B99A5B]" />
                </Link>
                <Link
                  href="/construction"
                  className="inline-flex items-center gap-2 border border-[#101D4B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#101D4B] uppercase hover:bg-[#101D4B] hover:text-white transition-colors"
                >
                  <span>{t.about.viewConstructionCta}</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden border border-[#C8CDD8]/60 bg-[#08142F]">
                <Image
                  src={PROJECT_IMAGES.exteriorDay}
                  alt={PROJECT_CONFIG.name[lang]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Numerical Counters */}
      <section className="py-16 bg-[#101D4B] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-editorial text-4xl sm:text-5xl font-semibold text-[#B99A5B]">
                <AnimatedCounter target={PROJECT_CONFIG.stats.landAreaSqm} suffix=" м²" />
              </div>
              <p className="mt-2 text-xs tracking-[0.16em] uppercase text-[#C8CDD8]">
                {t.about.landAreaLabel}
              </p>
            </div>
            <div>
              <div className="font-editorial text-4xl sm:text-5xl font-semibold text-[#B99A5B]">
                <AnimatedCounter target={PROJECT_CONFIG.stats.blocks} />
              </div>
              <p className="mt-2 text-xs tracking-[0.16em] uppercase text-[#C8CDD8]">
                {t.about.blocksLabel}
              </p>
            </div>
            <div>
              <div className="font-editorial text-4xl sm:text-5xl font-semibold text-[#B99A5B]">
                <AnimatedCounter target={PROJECT_CONFIG.stats.floors} />
              </div>
              <p className="mt-2 text-xs tracking-[0.16em] uppercase text-[#C8CDD8]">
                {t.about.floorsLabel}
              </p>
            </div>
            <div>
              <div className="font-editorial text-4xl sm:text-5xl font-semibold text-[#B99A5B]">
                <AnimatedCounter target={PROJECT_CONFIG.stats.apartments} />
              </div>
              <p className="mt-2 text-xs tracking-[0.16em] uppercase text-[#C8CDD8]">
                {t.about.apartmentsLabel}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Specifications */}
      <section className="py-20 bg-[#F5F6F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em] mb-10">
            {t.about.specsTitle}
          </h2>

          <div>
            <dl className="bg-white border border-[#C8CDD8]/70 divide-y divide-[#C8CDD8]/50">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-6 py-4"
                >
                  <dt className="sm:col-span-5 text-xs font-semibold tracking-[0.12em] uppercase text-[#17213B]/65">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-7 text-sm font-medium text-[#101D4B]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
