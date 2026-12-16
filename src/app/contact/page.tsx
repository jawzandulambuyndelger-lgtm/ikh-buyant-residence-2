"use client";

import { PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { PageHeader } from "@/components/PageHeader";
import { ContactLinks } from "@/components/ContactLinks";

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} backgroundImage={PROJECT_IMAGES.exteriorDusk} />
      <section className="py-20 bg-[#F5F6F8]">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="bg-[#08142F] p-6 sm:p-10 flex justify-center"><ContactLinks /></div>
        </div>
      </section>
    </>
  );
}
