"use client";

import Link from "next/link";

interface BrandItem {
  name: string;
  href: string;
  logo: string;
}

const brands: BrandItem[] = [
  {
    name: "Loro Piana",
    href: "/brands/loro-piana",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Loro_Piana_logo.png",
  },
  {
    name: "Hermès",
    href: "/brands/hermes",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Hermes_Logo.png",
  },
  {
    name: "Goyard",
    href: "/brands/goyard",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/30/Logo_Goyard.png",
  },
  {
    name: "Chanel",
    href: "/brands/chanel",
    logo: "https://storage.rainbrand.com/storage/v1/object/public/public-assets/brand-guidelines/chanel/chanel-logo.png?download=chanel-logo.png",
  },
  {
    name: "Moncler",
    href: "/brands/moncler",
    logo: "https://companieslogo.com/img/orig/MONC.MI_BIG-4103f14f.png?download=true&t=1720244492",
  },
  {
    name: "Dior",
    href: "/brands/dior",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Dior_Logo.png",
  },
  {
    name: "Louis Vuitton",
    href: "/brands/louis-vuitton",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Louis_Vuitton_logo.png",
  },
  {
    name: "Chrome Hearts",
    href: "/brands/chrome-hearts",
    logo: "https://storage.rainbrand.com/storage/v1/object/public/public-assets/brand-guidelines/chrome-hearts/chrome-hearts-logo.png?download=chrome-hearts-logo.png",
  },
  {
    name: "Saucony",
    href: "/brands/saucony",
    logo: "https://www.liblogo.com/img-logo/sa3454sb51-saucony-logo-saucony-png-solydes-do.png",
  },
  {
    name: "Nike",
    href: "/brands/nike",
    logo: "https://storage.rainbrand.com/storage/v1/object/public/public-assets/brand-guidelines/nike/nike-logo.png?download=nike-logo.png",
  },
  {
    name: "ASICS",
    href: "/brands/asics",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/23/AsicsLogo.png",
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
        <div className="grid grid-cols-2 gap-px overflow-hidden bg-[#ffffff] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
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

              {/* ORIGINAL BRAND LOGO */}
              <div className="flex h-12 w-full items-center justify-center whitespace-nowrap text-neutral-900 transition-transform duration-500 ease-out group-hover:scale-105">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-12 max-w-[90%] w-auto object-contain"
                />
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
