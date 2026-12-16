"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Car, ChevronDown, Phone } from "lucide-react";
import { PROJECT_CONFIG, PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";
import { ApartmentCatalog } from "@/components/ApartmentCatalog";
import { PriceCalculator } from "@/components/PriceCalculator";
import { BuildingExperience } from "@/components/building-viewer/BuildingExperience";

export default function HomePage() {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* 1. CINEMATIC FULL-SCREEN HERO */}
      <section className="relative min-h-screen flex flex-col justify-between bg-[#08142F] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={PROJECT_IMAGES.heroAerial}
            alt={PROJECT_CONFIG.name[lang]}
            fill
            sizes="100vw"
            priority
            className="object-cover object-center animate-hero-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08142F]/70 via-[#08142F]/45 to-[#08142F]/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08142F]/80 via-[#08142F]/35 to-transparent" />
        </div>

        {/* Spacer for fixed header */}
        <div className="h-24" />

        {/* Hero Main Content */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#B99A5B] uppercase mb-5 animate-fade-up">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.08] tracking-[0.04em] text-white animate-fade-up-delay-1">
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="block text-[#F5F6F8]">{t.hero.headlineLine2}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#C8CDD8] animate-fade-up-delay-2">
              {t.hero.supporting}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-up-delay-3">
              <Link
                href="/apartments"
                className="inline-flex items-center justify-center gap-2.5 bg-[#B99A5B] px-7 py-4 text-xs font-semibold tracking-[0.16em] text-[#08142F] uppercase transition-colors hover:bg-[#D4BA80]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2.5 border border-white/40 bg-white/5 px-7 py-4 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-xs transition-colors hover:bg-white hover:text-[#08142F]"
              >
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-8 flex justify-end">
          <a
            href="#project-overview"
            aria-label={t.hero.scrollLabel}
            className="hidden md:flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#C8CDD8] hover:text-white uppercase transition-colors"
          >
            <span>{t.hero.scrollLabel}</span>
            <ChevronDown className="h-4 w-4 text-[#B99A5B]" />
          </a>
        </div>
      </section>

      {/* 2. EDITORIAL PROJECT INTRODUCTION */}
      <section id="project-overview" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#B99A5B] uppercase">
                {t.about.eyebrow}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101D4B] tracking-[0.04em]">
                {t.about.title}
              </h2>
              <p className="text-base leading-relaxed text-[#17213B]/80">
                {t.about.description}
              </p>
              <p className="text-sm leading-relaxed text-[#17213B]/75">
                {t.about.architectureBody}
              </p>

              <dl className="grid grid-cols-2 gap-6 pt-4 border-t border-[#C8CDD8]/60">
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#17213B]/60">
                    {t.about.constructionLabel}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#101D4B]">
                    {PROJECT_CONFIG.stats.constructionType[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#17213B]/60">
                    {t.about.handoverLabel}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#101D4B]">
                    {PROJECT_CONFIG.stats.handoverFirstTwoBlocks[lang]}
                  </dd>
                </div>
              </dl>

              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#101D4B] uppercase border-b border-[#B99A5B] pb-1.5 hover:text-[#B99A5B] transition-colors"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#08142F]">
                <Image
                  src={PROJECT_IMAGES.exteriorDusk}
                  alt={PROJECT_CONFIG.name[lang]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/5] sm:mt-10 overflow-hidden bg-[#08142F]">
                <Image
                  src={PROJECT_IMAGES.exteriorDay}
                  alt={PROJECT_CONFIG.name[lang]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <BuildingExperience />

      {/* 3. NUMERICAL STATISTICS BAND */}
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

      {/* 4. INTERACTIVE APARTMENT SELECTION */}
      <ApartmentCatalog compact />

      {/* 5. PRICE & PAYMENT CALCULATOR */}
      <PriceCalculator />

      {/* 6. INFRASTRUCTURE & PARKING HIGHLIGHT */}
      <section className="py-24 bg-[#F5F6F8] border-t border-[#C8CDD8]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] bg-white border border-[#C8CDD8]/60 overflow-hidden">
                <Image
                  src={PROJECT_IMAGES.parkingCapacity}
                  alt={t.facilities.parkingSectionTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] bg-white border border-[#C8CDD8]/60 overflow-hidden">
                <Image
                  src={PROJECT_IMAGES.parkingBenefits}
                  alt={t.facilities.parkingHeated}
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#B99A5B] uppercase">
                {t.facilities.eyebrow}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em]">
                {t.facilities.parkingSectionTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#17213B]/80">
                {t.facilities.subtitle}
              </p>

              <div className="grid grid-cols-2 gap-6 pt-2">
                <div className="bg-white border border-[#C8CDD8]/60 p-5">
                  <Car className="h-5 w-5 text-[#B99A5B] mb-2" />
                  <div className="font-editorial text-3xl font-semibold text-[#101D4B]">
                    {PROJECT_CONFIG.parking.totalSpaces}
                  </div>
                  <div className="text-xs text-[#17213B]/70 mt-1">
                    {t.facilities.parkingTotal}
                  </div>
                </div>
                <div className="bg-white border border-[#C8CDD8]/60 p-5">
                  <Building2 className="h-5 w-5 text-[#B99A5B] mb-2" />
                  <div className="font-editorial text-3xl font-semibold text-[#101D4B]">
                    {PROJECT_CONFIG.parking.heatedGarageAreaSqm.toLocaleString("en-US")} м²
                  </div>
                  <div className="text-xs text-[#17213B]/70 mt-1">
                    {t.facilities.parkingArea}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/facilities"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#101D4B] uppercase border-b border-[#B99A5B] pb-1.5 hover:text-[#B99A5B] transition-colors"
                >
                  <span>{t.facilities.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. SALES CONTACT CTA BANNER */}
      <section className="py-20 bg-[#08142F] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#B99A5B] uppercase mb-3">
              {t.contact.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-[0.04em]">
              {t.contact.formTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#C8CDD8]">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <a
              href={PROJECT_CONFIG.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 border border-white/30 px-7 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-white hover:text-[#08142F] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#B99A5B]" />
              <span>{PROJECT_CONFIG.contact.phone}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-[#B99A5B] px-7 py-4 text-xs font-semibold tracking-[0.16em] text-[#08142F] uppercase hover:bg-[#D4BA80] transition-colors"
            >
              <span>{t.nav.bookCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
