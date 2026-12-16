"use client";

import { ExternalLink, Phone } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { useLanguage } from "@/lib/language-context";

export function ContactLinks() {
  const { t } = useLanguage();
  const facebookLinks = [
    { href: PROJECT_CONFIG.contact.facebookOfficial, label: t.contact.facebookOfficialLabel },
    { href: PROJECT_CONFIG.contact.facebookSales, label: t.contact.facebookSalesLabel },
  ];

  return (
    <div className="w-full lg:max-w-md space-y-3" data-contact-links>
      <a href={PROJECT_CONFIG.contact.phoneHref} className="flex items-center justify-between gap-4 border border-[#B99A5B]/50 bg-[#B99A5B]/10 px-6 py-5 text-white hover:bg-[#B99A5B]/20 transition-colors">
        <div>
          <span className="block text-xs tracking-[0.14em] text-[#C8CDD8] mb-1">{t.contact.phoneLabel}</span>
          <span className="font-editorial text-3xl font-semibold">{PROJECT_CONFIG.contact.phone}</span>
        </div>
        <Phone className="h-5 w-5 shrink-0 text-[#B99A5B]" />
      </a>
      {facebookLinks.map(link => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 border border-white/20 px-6 py-4 text-sm text-white hover:border-[#B99A5B] transition-colors">
          <span>{link.label}</span>
          <ExternalLink className="h-4 w-4 shrink-0 text-[#B99A5B]" />
        </a>
      ))}
    </div>
  );
}
