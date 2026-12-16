"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PROJECT_CONFIG, PROJECT_IMAGES } from "@/data/project";
import { useLanguage } from "@/lib/language-context";

export function Header() {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const isSolid = scrolled || !isHome || mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-[#08142F]/95 backdrop-blur-md border-b border-white/10 shadow-sm"
          : "bg-gradient-to-b from-[#08142F]/80 via-[#08142F]/35 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0 lg:-ml-6">
          <div className="relative h-11 w-11 overflow-hidden border border-[#B99A5B]/40 bg-[#101D4B]">
            <Image
              src={PROJECT_IMAGES.logoMain}
              alt={PROJECT_CONFIG.name[lang]}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-editorial text-base sm:text-lg font-semibold tracking-[0.12em] text-white">
              {PROJECT_CONFIG.name[lang]}
            </span>
            <span className="mt-1 text-[10px] tracking-[0.22em] text-[#C8CDD8] uppercase">
              {PROJECT_CONFIG.developer[lang]}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden xl:flex items-center gap-6">
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[11px] font-medium tracking-[0.14em] transition-colors py-1 border-b ${
                  active
                    ? "text-[#B99A5B] border-[#B99A5B]"
                    : "text-white/90 border-transparent hover:text-white hover:border-white/40"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center p-2 text-white hover:text-[#B99A5B] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-300 bg-[#08142F] border-t border-white/10 ${
          mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-4">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2.5 text-xs font-medium tracking-[0.16em] border-b border-white/5 transition-colors ${
                    active ? "text-[#B99A5B]" : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

        </div>
      </div>
    </header>
  );
}
