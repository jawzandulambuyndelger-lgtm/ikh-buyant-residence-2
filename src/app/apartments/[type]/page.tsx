import React from "react";
import { notFound } from "next/navigation";
import { APARTMENTS, getApartmentBySlug } from "@/data/project";
import { ApartmentDetailClient } from "@/components/ApartmentDetailClient";

export function generateStaticParams() {
  return APARTMENTS.map((apt) => ({ type: apt.id }));
}

export default async function ApartmentDetailPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const apartment = getApartmentBySlug(type);

  if (!apartment) {
    notFound();
  }

  return <ApartmentDetailClient apartment={apartment} />;
}
