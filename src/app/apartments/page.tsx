"use client";

import React from "react";
import { PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { PageHeader } from "@/components/PageHeader";
import { ApartmentCatalog } from "@/components/ApartmentCatalog";
import { PriceCalculator } from "@/components/PriceCalculator";

export default function ApartmentsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.apartments.eyebrow}
        title={t.apartments.title}
        subtitle={t.apartments.subtitle}
        backgroundImage={PROJECT_IMAGES.exteriorDay}
      />
      <ApartmentCatalog />
      <PriceCalculator />
    </>
  );
}
