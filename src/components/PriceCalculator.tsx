"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, Info, ArrowRight } from "lucide-react";
import { APARTMENTS, PROJECT_CONFIG } from "@/data/project";
import { useLanguage } from "@/lib/language-context";

interface PriceCalculatorProps {
  initialApartmentId?: string;
}

export function PriceCalculator({ initialApartmentId }: PriceCalculatorProps) {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState(
    initialApartmentId || APARTMENTS[0].id
  );
  const [priceInput, setPriceInput] = useState<string>(
    PROJECT_CONFIG.pricing.confirmedPricePerSqm
      ? String(PROJECT_CONFIG.pricing.confirmedPricePerSqm)
      : ""
  );
  const [downPaymentPct, setDownPaymentPct] = useState<number>(30);
  const [termMonths, setTermMonths] = useState<number>(
    PROJECT_CONFIG.pricing.defaultTermMonths
  );

  const selectedApartment = useMemo(
    () => APARTMENTS.find((a) => a.id === selectedId) || APARTMENTS[0],
    [selectedId]
  );

  const parsedPrice = Number(priceInput.replace(/[^0-9.]/g, ""));
  const hasValidPrice = Number.isFinite(parsedPrice) && parsedPrice > 0;

  const totalPrice = hasValidPrice ? selectedApartment.area * parsedPrice : 0;
  const downPaymentAmount = (totalPrice * downPaymentPct) / 100;
  const remainingAmount = Math.max(0, totalPrice - downPaymentAmount);
  const monthlyEstimate =
    remainingAmount > 0 && termMonths > 0 ? remainingAmount / termMonths : 0;

  const formatMoney = (amount: number) =>
    `${Math.round(amount).toLocaleString("en-US")} ${PROJECT_CONFIG.pricing.currency}`;

  return (
    <section className="py-20 bg-white border-t border-[#C8CDD8]/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#B99A5B] uppercase mb-3">
            {t.calculator.eyebrow}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D4B] tracking-[0.04em]">
            {t.calculator.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#17213B]/75">
            {t.calculator.subtitle}
          </p>
        </div>

        {/* Unconfirmed Pricing Notice */}
        {!PROJECT_CONFIG.pricing.isPriceConfirmed && (
          <div className="mb-8 flex items-start gap-3 border border-[#B99A5B]/50 bg-[#F5F6F8] p-4">
            <Info className="h-5 w-5 text-[#B99A5B] shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-[#101D4B]">
              {PROJECT_CONFIG.pricing.unconfirmedNotice[lang]}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs */}
          <div className="lg:col-span-7 bg-[#F5F6F8] border border-[#C8CDD8]/60 p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="calc-apt-type"
                  className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B] mb-2"
                >
                  {t.calculator.apartmentTypeLabel}
                </label>
                <select
                  id="calc-apt-type"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full border border-[#C8CDD8] bg-white px-4 py-3 text-sm text-[#17213B] focus:border-[#101D4B] focus:outline-none"
                >
                  {APARTMENTS.map((apt) => (
                    <option key={apt.id} value={apt.id}>
                      {t.apartments.typePrefix} {apt.code} — {apt.area.toFixed(2)} м² ({apt.rooms}{" "}
                      {t.apartments.roomsUnit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="calc-area"
                  className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B] mb-2"
                >
                  {t.calculator.areaLabel}
                </label>
                <input
                  id="calc-area"
                  type="text"
                  readOnly
                  value={`${selectedApartment.area.toFixed(2)} м²`}
                  className="w-full border border-[#C8CDD8] bg-white/70 px-4 py-3 text-sm font-semibold text-[#101D4B]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="calc-price-sqm"
                className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B] mb-2"
              >
                {t.calculator.pricePerSqmLabel}
              </label>
              <input
                id="calc-price-sqm"
                type="number"
                min={0}
                step={50000}
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder={t.calculator.pricePerSqmPlaceholder}
                className="w-full border border-[#C8CDD8] bg-white px-4 py-3 text-sm text-[#17213B] focus:border-[#101D4B] focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B] mb-3">
                {t.calculator.downPaymentLabel}
              </span>
              <div className="grid grid-cols-5 gap-2">
                {PROJECT_CONFIG.pricing.downPaymentOptions.map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDownPaymentPct(pct)}
                    className={`py-2.5 text-xs font-semibold tracking-[0.08em] border transition-colors cursor-pointer ${
                      downPaymentPct === pct
                        ? "bg-[#101D4B] text-white border-[#101D4B]"
                        : "bg-white text-[#17213B] border-[#C8CDD8] hover:border-[#101D4B]"
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            {downPaymentPct < 100 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="calc-term"
                    className="text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B]"
                  >
                    {t.calculator.termMonthsLabel}
                  </label>
                  <span className="text-sm font-semibold text-[#101D4B]">
                    {termMonths} {t.calculator.monthsUnit}
                  </span>
                </div>
                <input
                  id="calc-term"
                  type="range"
                  min={6}
                  max={60}
                  step={6}
                  value={termMonths}
                  onChange={(e) => setTermMonths(Number(e.target.value))}
                  className="w-full accent-[#101D4B]"
                />
              </div>
            )}
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-5 bg-[#08142F] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#B99A5B] uppercase mb-6">
                <Calculator className="h-4 w-4" />
                <span>
                  {t.apartments.typePrefix} {selectedApartment.code} ·{" "}
                  {selectedApartment.area.toFixed(2)} м²
                </span>
              </div>

              {hasValidPrice ? (
                <dl className="space-y-5">
                  <div className="border-b border-white/10 pb-4">
                    <dt className="text-xs tracking-[0.1em] uppercase text-[#C8CDD8]">
                      {t.calculator.totalPriceLabel}
                    </dt>
                    <dd className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold text-white">
                      {formatMoney(totalPrice)}
                    </dd>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-4">
                    <div>
                      <dt className="text-xs text-[#C8CDD8]">
                        {t.calculator.downPaymentAmountLabel} ({downPaymentPct}%)
                      </dt>
                      <dd className="mt-1 text-lg font-semibold text-[#B99A5B]">
                        {formatMoney(downPaymentAmount)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#C8CDD8]">
                        {t.calculator.remainingAmountLabel}
                      </dt>
                      <dd className="mt-1 text-lg font-semibold text-white">
                        {formatMoney(remainingAmount)}
                      </dd>
                    </div>
                  </div>

                  {downPaymentPct < 100 && (
                    <div>
                      <dt className="text-xs text-[#C8CDD8]">
                        {t.calculator.monthlyEstimateLabel} ({termMonths}{" "}
                        {t.calculator.monthsUnit})
                      </dt>
                      <dd className="mt-1 text-2xl font-semibold text-white">
                        {formatMoney(monthlyEstimate)}
                      </dd>
                    </div>
                  )}
                </dl>
              ) : (
                <div className="py-8 border-y border-white/10">
                  <p className="text-sm text-[#C8CDD8] leading-relaxed">
                    {t.calculator.enterPriceHint}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-[11px] leading-relaxed text-[#C8CDD8]/75">
                {t.calculator.estimateDisclaimer}
              </p>
              <Link
                href={`/contact?type=${selectedApartment.id}`}
                className="flex w-full items-center justify-center gap-2 bg-[#B99A5B] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#08142F] uppercase transition-colors hover:bg-[#D4BA80]"
              >
                <span>{t.calculator.requestQuoteCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
