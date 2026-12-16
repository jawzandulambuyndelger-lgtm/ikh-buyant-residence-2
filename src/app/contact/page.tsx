"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { PROJECT_CONFIG, PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { PageHeader } from "@/components/PageHeader";
import { InquiryForm } from "@/components/InquiryForm";

function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type") || "";
  return <InquiryForm defaultApartmentId={typeParam} />;
}

export default function ContactPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        backgroundImage={PROJECT_IMAGES.exteriorDusk}
      />

      <section className="py-20 bg-[#F5F6F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Sales Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#08142F] text-white p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase mb-2">
                    {t.contact.phoneLabel}
                  </p>
                  <a
                    href={PROJECT_CONFIG.contact.phoneHref}
                    className="font-editorial text-4xl font-semibold text-white hover:text-[#B99A5B] transition-colors"
                  >
                    {PROJECT_CONFIG.contact.phone}
                  </a>
                  <div className="mt-4">
                    <a
                      href={PROJECT_CONFIG.contact.phoneHref}
                      className="inline-flex items-center gap-2 bg-[#B99A5B] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#08142F] uppercase hover:bg-[#D4BA80] transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span>{t.contact.callNow}</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 space-y-3">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase">
                    {t.contact.addressLabel}
                  </p>
                  <div className="flex items-start gap-2.5 text-sm text-[#C8CDD8]">
                    <MapPin className="h-4 w-4 text-[#B99A5B] shrink-0 mt-0.5" />
                    <span>{PROJECT_CONFIG.address[lang]}</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 space-y-3">
                  <a
                    href={PROJECT_CONFIG.contact.facebookOfficial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-white/15 px-4 py-3 text-xs font-medium text-white hover:border-[#B99A5B] transition-colors"
                  >
                    <span>{t.contact.facebookOfficialLabel}</span>
                    <ExternalLink className="h-4 w-4 text-[#B99A5B]" />
                  </a>
                  <a
                    href={PROJECT_CONFIG.contact.facebookSales}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-white/15 px-4 py-3 text-xs font-medium text-white hover:border-[#B99A5B] transition-colors"
                  >
                    <span>{t.contact.facebookSalesLabel}</span>
                    <ExternalLink className="h-4 w-4 text-[#B99A5B]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Sales Inquiry Form */}
            <div className="lg:col-span-7">
              <Suspense fallback={<InquiryForm />}>
                <ContactFormWrapper />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
