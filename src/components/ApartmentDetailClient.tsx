"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { APARTMENTS, type ApartmentType } from "@/data/project";
import { useLanguage } from "@/lib/language-context";
import { PriceCalculator } from "./PriceCalculator";

interface ApartmentDetailClientProps {
  apartment: ApartmentType;
}

export function ApartmentDetailClient({ apartment }: ApartmentDetailClientProps) {
  const { lang, t } = useLanguage();
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen]);

  const handleZoomIn = () => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
  const handleReset = () => setZoom(1);

  const otherApartments = APARTMENTS.filter((a) => a.id !== apartment.id);

  return (
    <>
      {/* Top Dark Header Bar */}
      <section className="bg-[#08142F] pt-28 pb-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/apartments"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#C8CDD8] hover:text-white uppercase mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#B99A5B]" />
            <span>{t.apartments.backToCatalog}</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#B99A5B] uppercase mb-2">
                {t.apartments.eyebrow}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-[0.04em]">
                {t.apartments.typePrefix} {apartment.code} — {apartment.area.toFixed(2)} м²
              </h1>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#C8CDD8]">
              <div>
                <span className="text-xs uppercase tracking-[0.14em] text-[#B99A5B] block">
                  {t.apartments.roomCountLabel}
                </span>
                <span className="text-lg font-semibold text-white">
                  {apartment.rooms} {t.apartments.roomsUnit}
                </span>
              </div>
              {apartment.windowDirection && (
                <div className="border-l border-white/15 pl-6">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#B99A5B] block">
                    {t.apartments.directionLabel}
                  </span>
                  <span className="text-sm font-medium text-white">
                    {apartment.windowDirection[lang]}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Floor Plan & Room Breakdown */}
      <section className="py-16 bg-[#F5F6F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Floor Plan Viewer */}
            <div className="lg:col-span-7 bg-white border border-[#C8CDD8]/70 flex flex-col">
              <div className="flex flex-wrap items-center justify-end gap-3 px-5 py-3.5 border-b border-[#C8CDD8]/50 bg-[#F5F6F8]/60">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= 1}
                    title={t.apartments.zoomOut}
                    aria-label={t.apartments.zoomOut}
                    className="p-2 border border-[#C8CDD8] bg-white text-[#101D4B] hover:border-[#101D4B] disabled:opacity-40 cursor-pointer"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="px-2 text-xs font-semibold text-[#101D4B] min-w-[48px] text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom >= 2.5}
                    title={t.apartments.zoomIn}
                    aria-label={t.apartments.zoomIn}
                    className="p-2 border border-[#C8CDD8] bg-white text-[#101D4B] hover:border-[#101D4B] disabled:opacity-40 cursor-pointer"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    title={t.apartments.resetZoom}
                    aria-label={t.apartments.resetZoom}
                    className="p-2 border border-[#C8CDD8] bg-white text-[#101D4B] hover:border-[#101D4B] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullscreen(true)}
                    title={t.apartments.fullscreen}
                    aria-label={t.apartments.fullscreen}
                    className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 bg-[#101D4B] text-white text-xs font-medium hover:bg-[#08142F] cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.apartments.fullscreen}</span>
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-h-[420px] sm:min-h-[540px] overflow-auto bg-white p-6 flex items-center justify-center">
                <div
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: "center center",
                  }}
                  className="relative w-full h-[400px] sm:h-[500px] transition-transform duration-200"
                >
                  <Image
                    src={apartment.floorPlanImage}
                    alt={`${t.apartments.typePrefix} ${apartment.code} - ${apartment.area} m²`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Specifications & Room Breakdown */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#C8CDD8]/70 p-6 sm:p-8">
                <h2 className="text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase mb-4">
                  {t.apartments.specsTitle}
                </h2>
                <p className="text-sm leading-relaxed text-[#17213B]/85 mb-6">
                  {apartment.summary[lang]}
                </p>

                {apartment.windowDirection && (
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#101D4B] mb-6 pb-6 border-b border-[#C8CDD8]/50">
                    <Compass className="h-4 w-4 text-[#B99A5B]" />
                    <span>{apartment.windowDirection[lang]}</span>
                  </div>
                )}

                <h3 className="text-xs font-semibold tracking-[0.18em] text-[#101D4B] uppercase mb-4">
                  {t.apartments.roomBreakdownTitle}
                </h3>

                <dl className="divide-y divide-[#C8CDD8]/40 border-y border-[#C8CDD8]/50">
                  {apartment.roomBreakdown.map((room, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-3 text-sm"
                    >
                      <dt className="text-[#17213B]/80">{room.label[lang]}</dt>
                      <dd className="font-semibold text-[#101D4B]">
                        {room.area.toFixed(2)} м²
                      </dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-3.5 text-sm bg-[#F5F6F8] px-3 -mx-3">
                    <dt className="font-semibold uppercase tracking-[0.1em] text-[#101D4B]">
                      {t.apartments.areaLabel}
                    </dt>
                    <dd className="font-editorial text-xl font-semibold text-[#101D4B]">
                      {apartment.area.toFixed(2)} м²
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <Link
                    href={`/contact?type=${apartment.id}`}
                    className="flex w-full items-center justify-center gap-2 bg-[#B99A5B] px-6 py-4 text-xs font-semibold tracking-[0.16em] text-[#08142F] uppercase hover:bg-[#D4BA80] transition-colors"
                  >
                    <span>{t.apartments.inquireThisType}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-selected Price Calculator */}
      <PriceCalculator initialApartmentId={apartment.id} />

      {/* Other Apartment Types */}
      <section className="py-16 bg-[#F5F6F8] border-t border-[#C8CDD8]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#101D4B] tracking-[0.04em] mb-8">
            {t.apartments.otherTypesTitle}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {otherApartments.map((apt) => (
              <Link
                key={apt.id}
                href={`/apartments/${apt.id}`}
                className="bg-white border border-[#C8CDD8]/70 p-4 hover:border-[#101D4B] transition-colors"
              >
                <div className="text-xs font-semibold tracking-[0.14em] text-[#B99A5B] uppercase">
                  {t.apartments.typePrefix} {apt.code}
                </div>
                <div className="mt-1 font-editorial text-2xl font-semibold text-[#101D4B]">
                  {apt.area.toFixed(2)} м²
                </div>
                <div className="mt-1 text-xs text-[#17213B]/70">
                  {apt.rooms} {t.apartments.roomsUnit}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${t.apartments.typePrefix} ${apartment.code}`}
          className="fixed inset-0 z-[100] bg-[#08142F]/95 flex flex-col"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 text-white">
            <div className="font-editorial text-xl font-semibold tracking-[0.08em]">
              {t.apartments.typePrefix} {apartment.code} — {apartment.area.toFixed(2)} м²
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleZoomOut}
                className="p-2 border border-white/20 text-white hover:border-[#B99A5B] cursor-pointer"
                aria-label={t.apartments.zoomOut}
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="px-2 text-xs font-semibold">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                className="p-2 border border-white/20 text-white hover:border-[#B99A5B] cursor-pointer"
                aria-label={t.apartments.zoomIn}
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  handleReset();
                  setFullscreen(false);
                }}
                className="ml-2 inline-flex items-center gap-1.5 bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>{t.apartments.closeFullscreen}</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-6 flex items-center justify-center">
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "center center",
              }}
              className="relative w-full max-w-5xl h-[80vh] bg-white p-4 transition-transform duration-200"
            >
              <Image
                src={apartment.floorPlanImage}
                alt={`${t.apartments.typePrefix} ${apartment.code}`}
                fill
                sizes="100vw"
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
