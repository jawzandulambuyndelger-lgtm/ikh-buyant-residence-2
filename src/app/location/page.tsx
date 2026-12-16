"use client";

import React from "react";
import { Bus, GraduationCap, MapPin, ShoppingBag } from "lucide-react";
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

      <section className="py-20 bg-[#F5F6F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
            <div className="min-w-0 xl:col-span-5">
              {/* Address-based map. */}
              <div className="border border-[#C8CDD8]/70 bg-white overflow-hidden">
                <iframe
                  title={PROJECT_CONFIG.name[lang]}
                  src={`https://maps.google.com/maps?q=${PROJECT_CONFIG.map.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="block w-full h-[340px] sm:h-[460px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Three infrastructure cards beside the map on desktop. */}
            <div className="min-w-0 xl:col-span-7" aria-labelledby="surrounding-infrastructure">
              <h2 id="surrounding-infrastructure" className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F223D] tracking-[0.04em] mb-8">
                {t.location.surroundingsTitle}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {t.location.surroundings.map((item, idx) => {
                  const Icon = SURROUNDING_ICONS[idx] || MapPin;
                  return (
                    <article
                      key={idx}
                      className="min-w-0 bg-white border border-[#C8CDD8]/70 border-t-2 border-t-[#B99A5B] p-6 sm:p-8 xl:p-5 space-y-4"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center bg-[#0F223D] text-[#B99A5B]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#0F223D]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#17213B]/80">
                        {item.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
