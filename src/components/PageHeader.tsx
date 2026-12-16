"use client";

import React from "react";
import Image from "next/image";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  backgroundImage,
}: PageHeaderProps) {
  return (
    <section className="relative bg-[#08142F] pt-32 pb-20 text-white overflow-hidden">
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08142F]/85 via-[#08142F]/80 to-[#08142F]" />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#B99A5B] uppercase mb-4 animate-fade-up">
          {eyebrow}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.04em] text-white max-w-4xl animate-fade-up-delay-1">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#C8CDD8] animate-fade-up-delay-2">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
