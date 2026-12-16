"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { APARTMENTS, PROJECT_CONFIG, PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { lang, t } = useLanguage();

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/apartments", label: t.nav.apartments },
    { href: "/facilities", label: t.nav.facilities },
    { href: "/construction", label: t.nav.construction },
    { href: "/location", label: t.nav.location },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#08142F] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden border border-[#B99A5B]/40 bg-[#101D4B]">
                <Image
                  src={PROJECT_IMAGES.logoMain}
                  alt={PROJECT_CONFIG.name[lang]}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-editorial text-lg font-semibold tracking-[0.12em] text-white">
                  {PROJECT_CONFIG.name[lang]}
                </div>
                <div className="text-[10px] tracking-[0.2em] text-[#B99A5B] uppercase">
                  {PROJECT_CONFIG.developer[lang]}
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#C8CDD8]">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase mb-5">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#C8CDD8] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Apartments Column */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase mb-5">
              {t.footer.apartmentsTitle}
            </h3>
            <ul className="grid grid-cols-2 gap-2.5">
              {APARTMENTS.map((apt) => (
                <li key={apt.id}>
                  <Link
                    href={`/apartments/${apt.id}`}
                    className="text-sm text-[#C8CDD8] hover:text-white transition-colors"
                  >
                    {t.apartments.typePrefix} {apt.code} · {apt.area.toFixed(2)} м²
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase mb-5">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-4 text-sm text-[#C8CDD8]">
              <li>
                <a
                  href={PROJECT_CONFIG.contact.phoneHref}
                  className="flex items-center gap-2.5 text-white font-medium hover:text-[#B99A5B] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#B99A5B] shrink-0" />
                  <span>{PROJECT_CONFIG.contact.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#B99A5B] shrink-0 mt-0.5" />
                <span>{PROJECT_CONFIG.shortAddress[lang]}</span>
              </li>
              <li className="pt-1 space-y-2">
                <a
                  href={PROJECT_CONFIG.contact.facebookOfficial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs tracking-[0.06em] text-[#C8CDD8] hover:text-white transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#B99A5B]" />
                  <span>{t.contact.facebookOfficialLabel}</span>
                </a>
                <a
                  href={PROJECT_CONFIG.contact.facebookSales}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs tracking-[0.06em] text-[#C8CDD8] hover:text-white transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#B99A5B]" />
                  <span>{t.contact.facebookSalesLabel}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C8CDD8]/80">
          <p>{t.footer.copyright}</p>
          <p className="tracking-[0.12em] uppercase">
            {PROJECT_CONFIG.developer[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
}
