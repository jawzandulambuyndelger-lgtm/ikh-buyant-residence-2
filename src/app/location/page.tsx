"use client";

import React from "react";
import { Bus, ExternalLink, GraduationCap, MapPin, ShoppingBag } from "lucide-react";
import { PROJECT_CONFIG, PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { PageHeader } from "@/components/PageHeader";

const SURROUNDING_ICONS = [GraduationCap, Bus, ShoppingBag];

export default function LocationPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.location.eyebrow}
        title={t.location.title}
        subtitle={t.location.subtitle}
        backgroundImage={PROJECT_IMAGES.heroAerial}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Address */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F5F6F8] border border-[#C8CDD8]/70 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase">
                  <MapPin className="h-4 w-4" />
                  <span>{t.location.addressLabel}</span>
                </div>
                <p className="font-editorial text-2xl font-semibold text-[#101D4B] leading-snug">
                  {PROJECT_CONFIG.address[lang]}
                </p>
                <div className="pt-2">
                  <a
                    href={PROJECT_CONFIG.map.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#101D4B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#08142F] transition-colors"
                  >
                    <span>{t.location.openGoogleMaps}</span>
                    <ExternalLink className="h-4 w-4 text-[#B99A5B]" />
                  </a>
                </div>
                <p className="text-xs leading-relaxed text-[#17213B]/70 pt-2">
                  {t.location.mapNote}
                </p>
              </div>

            </div>

            {/* Interactive Address-Based Map */}
            <div className="lg:col-span-7">
              <div className="border border-[#C8CDD8]/70 bg-[#F5F6F8] overflow-hidden">
                <iframe
                  title={PROJECT_CONFIG.name[lang]}
                  src={`https://maps.google.com/maps?q=${PROJECT_CONFIG.map.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-[460px] lg:h-[560px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Amenities */}
      <section className="py-20 bg-[#F5F6F8] border-t border-[#C8CDD8]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em] mb-10">
            {t.location.surroundingsTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.location.surroundings.map((item, idx) => {
              const Icon = SURROUNDING_ICONS[idx] || MapPin;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#C8CDD8]/70 p-8 space-y-4"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-[#101D4B] text-[#B99A5B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#101D4B]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#17213B]/80">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
