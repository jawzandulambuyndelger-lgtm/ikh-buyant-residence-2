"use client";

import React from "react";
import Image from "next/image";
import { Building2, Car, ShieldCheck, Store, Trees } from "lucide-react";
import { PROJECT_CONFIG, PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

const CARD_ICONS = [Store, Car, Trees, ShieldCheck, Building2];

export default function FacilitiesPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.facilities.eyebrow}
        title={t.facilities.title}
        subtitle={t.facilities.subtitle}
        backgroundImage={PROJECT_IMAGES.heroAerial}
      />

      {/* 5 Feature Cards */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.facilities.cards.map((card, idx) => {
              const Icon = CARD_ICONS[idx] || Building2;
              return (
                <Reveal key={card.id} delayMs={idx * 70}>
                  <div className="h-full border border-[#C8CDD8]/70 bg-[#F5F6F8] p-8 flex flex-col justify-between transition-colors hover:border-[#101D4B]">
                    <div>
                      <div className="inline-flex h-12 w-12 items-center justify-center bg-[#101D4B] text-[#B99A5B] mb-6">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="font-editorial text-2xl font-semibold text-[#101D4B] tracking-[0.04em]">
                        {card.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#17213B]/80">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parking Infrastructure Section */}
      <section className="py-20 bg-[#F5F6F8] border-t border-[#C8CDD8]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#B99A5B] uppercase mb-3">
              {t.facilities.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em]">
              {t.facilities.parkingSectionTitle}
            </h2>
          </div>

          {/* Parking Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            <div className="bg-white border border-[#C8CDD8]/70 p-6">
              <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B]">
                {PROJECT_CONFIG.parking.totalSpaces}
              </div>
              <div className="mt-1 text-xs text-[#17213B]/75">
                {t.facilities.parkingTotal}
              </div>
            </div>
            <div className="bg-white border border-[#C8CDD8]/70 p-6">
              <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B]">
                {PROJECT_CONFIG.parking.outdoorSpaces}
              </div>
              <div className="mt-1 text-xs text-[#17213B]/75">
                {t.facilities.parkingOutdoor}
              </div>
            </div>
            <div className="bg-white border border-[#C8CDD8]/70 p-6">
              <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B]">
                ~{PROJECT_CONFIG.parking.heatedGarageSpaces}
              </div>
              <div className="mt-1 text-xs text-[#17213B]/75">
                {t.facilities.parkingHeated}
              </div>
            </div>
            <div className="bg-white border border-[#C8CDD8]/70 p-6">
              <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B]">
                {PROJECT_CONFIG.parking.heatedGarageAreaSqm.toLocaleString("en-US")} м²
              </div>
              <div className="mt-1 text-xs text-[#17213B]/75">
                {t.facilities.parkingArea}
              </div>
            </div>
            <div className="bg-white border border-[#C8CDD8]/70 p-6 col-span-2 lg:col-span-1">
              <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B]">
                {t.facilities.parkingLevelsValue}
              </div>
              <div className="mt-1 text-xs text-[#17213B]/75">
                {t.facilities.parkingLevels}
              </div>
            </div>
          </div>

          {/* Official Parking Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-[16/11] bg-white border border-[#C8CDD8]/70 overflow-hidden">
              <Image
                src={PROJECT_IMAGES.parkingCapacity}
                alt={t.facilities.parkingTotal}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-2"
              />
            </div>
            <div className="relative aspect-[16/11] bg-white border border-[#C8CDD8]/70 overflow-hidden">
              <Image
                src={PROJECT_IMAGES.parkingBenefits}
                alt={t.facilities.parkingHeated}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-2"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
