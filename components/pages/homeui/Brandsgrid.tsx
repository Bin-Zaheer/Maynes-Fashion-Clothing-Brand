"use client";

import React from "react";
import Link from "next/link";

interface BrandItem {
  name: string;
  href: string;
  logo: React.ReactNode;
}

const brands: BrandItem[] = [
  {
    name: "Loro Piana",
    href: "/brands/loro-piana",
    logo: (
      <span className="font-serif italic text-[19px] tracking-tight">
        Loro Piana
      </span>
    ),
  },
  {
    name: "Hermès",
    href: "/brands/hermes",
    logo: (
      <span className="font-serif text-[22px] font-medium tracking-[0.12em]">
        HERMÈS
      </span>
    ),
  },
  {
    name: "Goyard",
    href: "/brands/goyard",
    logo: (
      <span className="font-serif text-[21px] font-semibold tracking-[0.12em]">
        GOYARD
      </span>
    ),
  },
  {
    name: "Chanel",
    href: "/brands/chanel",
    logo: (
      <span className="font-serif text-[25px] font-medium tracking-[0.2em]">
        CHANEL
      </span>
    ),
  },
  {
    name: "Moncler",
    href: "/brands/moncler",
    logo: (
      <span className="font-sans text-[20px] font-black tracking-[0.17em]">
        MONCLER
      </span>
    ),
  },
  {
    name: "Dior",
    href: "/brands/dior",
    logo: (
      <span className="font-serif text-[26px] font-normal tracking-[0.04em]">
        Dior
      </span>
    ),
  },
  {
    name: "Louis Vuitton",
    href: "/brands/louis-vuitton",
    logo: (
      <span className="block max-w-full whitespace-nowrap text-center font-serif text-[clamp(13px,2vw,18px)] font-bold  leading-none tracking-[0.01em]">
        LOUIS VUITTON
      </span>
    ),
  },
  {
    name: "Chrome Hearts",
    href: "/brands/chrome-hearts",
    logo: (
      <span className="font-serif text-[15px] font-bold tracking-[0.02em]">
        CHROME HEARTS
      </span>
    ),
  },
  {
    name: "Saucony",
    href: "/brands/saucony",
    logo: (
      <span className="font-sans text-[23px] font-black italic tracking-[-0.07em]">
        SAUCONY
      </span>
    ),
  },
  {
    name: "Nike",
    href: "/brands/nike",
    logo: (
      <span className="font-sans text-[27px] font-black italic tracking-[-0.07em]">
        NIKE
      </span>
    ),
  },
  {
    name: "ASICS",
    href: "/brands/asics",
    logo: (
      <span className="font-sans text-[24px] font-black italic tracking-[-0.04em]">
        ASICS
      </span>
    ),
  },
];

export default function Brandsgrid() {
  return (
    <section className="w-full bg-white py-12 text-neutral-950 sm:py-16 lg:py-5">
      <div className="mx-auto max-w-[1440px] px-4">
        {/* SECTION HEADER */}
        <div className="mb-7 flex items-end justify-between border-b border-neutral-200 pb-5 sm:mb-9">
          <div>
            <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.28em] text-neutral-400">
              MAYNES FASHION / OUR SELECTION
            </p>

            <h2 className="text-[21px] font-semibold uppercase tracking-[-0.7px] sm:text-[26px]">
              Discover our brands
              <span className="text-neutral-400">
                .
              </span>
            </h2>

            <p className="mt-2 text-[11px] text-neutral-500 sm:text-xs">
              Explore the labels defining
              contemporary style.
            </p>
          </div>
        </div>

        {/* BRAND COUNT */}
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-neutral-400">
            BRAND DIRECTORY
          </span>

          <span className="text-[9px] tracking-wider text-neutral-400">
            {brands.length} BRANDS
          </span>
        </div>

        {/* PREMIUM BRAND GRID */}
        <div className="grid grid-cols-2 gap-px overflow-hidden  bg-[#ffffff] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={brand.href}
              title={`Explore ${brand.name}`}
              aria-label={`Explore ${brand.name}`}
              className="group relative flex min-h-[125px] flex-col items-center border border-[#e9e7e2] justify-center gap-3 overflow-hidden bg-white px-3 py-5 transition-colors duration-300 hover:bg-[#faf9f6] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black sm:min-h-[140px] sm:gap-4"
            >
              {/* HOVER DETAIL */}
              <span className="pointer-events-none absolute inset-x-4 top-0 h-px origin-left scale-x-0 bg-neutral-900 transition-transform duration-500 group-hover:scale-x-100" />

              {/* BRAND WORDMARK */}
              <div className="flex h-12 w-full items-center justify-center whitespace-nowrap text-neutral-900 transition-transform duration-500 ease-out group-hover:scale-105">
                {brand.logo}
              </div>

              {/* BRAND NAME */}
              <div className="flex w-full items-center justify-center gap-1.5">
                <span className="truncate text-center text-[9px] font-semibold uppercase tracking-[0.12em] text-neutral-500 transition-colors duration-300 group-hover:text-black sm:text-[11px]">
                  {brand.name}
                </span>

                <span className="hidden text-[9px] text-neutral-400 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 sm:inline">
                  ↗
                </span>
              </div>

              {/* BOTTOM DETAIL */}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-neutral-900 opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
            </Link>
          ))}
        </div>

        {/* MOBILE DIRECTORY LINK */}
        <div className="mt-7 flex justify-center sm:hidden">
          <Link
            href="/brands"
            className="inline-flex items-center gap-3 border border-black px-7 py-3 text-[9px] font-semibold uppercase tracking-[0.17em] transition-colors hover:bg-black hover:text-white"
          >
            VIEW ALL BRANDS
            <span>→</span>
          </Link>
        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
          <span className="text-[8px] uppercase tracking-[0.16em] text-neutral-400">
            CURATED FOR YOUR ROTATION
          </span>

          <span className="text-[8px] uppercase tracking-[0.16em] text-neutral-400">
            MAYNES FASHION
          </span>
        </div>
      </div>
    </section>
  );
}
