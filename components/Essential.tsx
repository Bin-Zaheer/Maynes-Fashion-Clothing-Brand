"use client";

import { useState } from "react";
import Link from "next/link";

interface Product {
  id: number;
  brand: string;
  name: string;
  price: string;
  image: string;
  href: string;
  imageAlt: string;
}

const campaignImage =
  "https://www.highsnobiety.com/static-assets/dato/1651073299-essentials-fear-of-god-ss22-collection-restock-delivery-7.jpg";

const products: Product[] = [
  {
    id: 1,
    brand: "Fear Of God Essentials",
    name: "Fear Of God Essentials Black Hoodie (SS22)",
    price: "£900",
    image:
      "https://fourofive.com/cdn/shop/files/FearofGodEssentialsHoodie_Black.jpg?v=1725711036&width=1403",
    href: "/products/essentials-black-hoodie-ss22",
    imageAlt:
      "Fear of God Essentials black pullover hoodie, front view",
  },
  {
    id: 2,
    brand: "Fear Of God Essentials",
    name: "Fear Of God Essentials Dark Oatmeal Hoodie (SS22)",
    price: "£700",
    image:
      "https://www.crepslocker.com/cdn/shop/products/Fear-Of-God-Essentials-Dark-Heather-Oatmeal-Hoodie-_SS22_-Crepslocker-Front.jpg?v=1658747575",
    href: "/products/essentials-dark-oatmeal-hoodie-ss22",
    imageAlt:
      "Fear of God Essentials dark oatmeal hoodie, front view",
  },
  {
    id: 3,
    brand: "Fear Of God Essentials",
    name: "Fear Of God Essentials Light Oatmeal Hoodie (SS22)",
    price: "£2,200",
    image:
      "https://foreve£ourcing.co.uk/cdn/shop/files/fear-of-god-essentials-hoodie-light-heather-oatmeal-ss22.jpg?v=1790725153&width=700",
    href: "/products/essentials-light-oatmeal-hoodie-ss22",
    imageAlt:
      "Fear of God Essentials light heather oatmeal hoodie, front view",
  },
  {
    id: 4,
    brand: "Fear Of God Essentials",
    name: "Fear Of God Essentials Dark Oatmeal Sweatpants (SS22)",
    price: "£2,200",
    image:
      "https://www.crepslocker.com/cdn/shop/products/Fear-Of-God-Essentials-Dark-Heather-Oatmeal-Sweatpants-_SS22_-Crepslocker-front.jpg?v=1658747256&width=600",
    href: "/products/essentials-dark-oatmeal-sweatpants-ss22",
    imageAlt:
      "Fear of God Essentials dark oatmeal sweatpants, front view",
  },
];

type EditorialImageProps = {
  src: string;
  alt: string;
  className: string;
  loading?: "eager" | "lazy";
  fit?: "cover" | "contain";
};

function EditorialImage({
  src,
  alt,
  className,
  loading = "lazy",
  fit = "contain",
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={`${alt} — image unavailable`}
        className={`${className} flex items-center justify-center bg-[#f0efed] text-center`}
      >
        <span className="px-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
          Fear Of God Essentials
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      draggable={false}
      onError={() => setHasError(true)}
      className={`${className} ${fit === "contain" ? "object-contain" : "object-cover"}`}
    />
  );
}

export default function EssentialsShowcase() {
  return (
    <section className="w-full bg-white px-4 py-8 text-[#111] sm:px-6 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch lg:gap-9 xl:gap-12">
          {/* ESSENTIALS EDITORIAL FEATURE */}
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
              <div>
                <p className="mb-2 text-[8px] font-semibold uppercase tracking-[0.24em] text-neutral-400 sm:text-[9px]">
                  THE COLLECTION / SS22
                </p>
                <h2 className="text-[18px] font-semibold uppercase leading-[1.05] tracking-[-0.055em] sm:text-[22px] md:text-[25px]">
                  Fear Of God{" "}
                  <span className="font-light">
                    Essentials
                  </span>
                </h2>
              </div>
              <span className="shrink-0 pb-0.5 text-[8px] font-medium uppercase tracking-[0.16em] text-neutral-400 sm:text-[9px]">
                THE ESSENTIALS EDIT
              </span>
            </div>

            <div className="group relative aspect-[4/4.3] w-full flex-1 overflow-hidden bg-[#e9e8e5] lg:aspect-auto lg:min-h-[610px]">
              <EditorialImage
                src={campaignImage}
                alt="Fear of God Essentials SS22 fashion campaign"
                loading="eager"
                fit="cover"
                className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/30 to-transparent" />

              <div className="absolute bottom-0 left-0 p-4 text-white sm:p-6">
                <p className="text-[8px] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-[9px]">
                  FEAR OF GOD
                </p>
                <p className="mt-1 text-[22px] font-semibold uppercase leading-none tracking-[-0.05em] sm:text-[30px]">
                  ESSENTIALS
                </p>
              </div>

              <Link
                href="/collections/fear-of-god-essentials"
                aria-label="Shop Fear of God Essentials collection"
                className="group/button absolute bottom-0 right-0 z-10 inline-flex min-h-[43px] items-center gap-3 bg-white px-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#111] transition-colo£ hover:bg-[#f1f1f1] sm:min-h-[50px] sm:px-6 sm:text-[10px]"
              >
                SHOP ESSENTIALS
                <span className="text-[15px] leading-none transition-transform duration-200 group-hover/button:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* FEATURED PRODUCTS */}
          <div className="min-w-0 lg:col-span-5 lg:flex lg:flex-col lg:pt-[1px]">
            <div className="mb-4 flex items-center justify-between border-b border-neutral-200 pb-3 sm:mb-5">
              <h3 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-700 sm:text-[10px]">
                SHOP THE EDIT
              </h3>
              <Link
                href="/collections/fear-of-god-essentials"
                className="text-[8px] font-semibold uppercase tracking-[0.15em] text-neutral-500 transition-colo£ hover:text-black sm:text-[9px]"
              >
                VIEW COLLECTION
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:flex-1 lg:gap-x-5 lg:gap-y-8 xl:gap-x-6">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="group min-w-0"
                >
                  <Link
                    href={product.href}
                    aria-label={`View ${product.name}`}
                    className="block"
                  >
                    <div className="relative aspect-[4/4.7] w-full overflow-hidden bg-[#f3f2f0]">
                      <EditorialImage
                        src={product.image}
                        alt={product.imageAlt}
                        fit="contain"
                        className="h-full w-full p-3 transition-transform duration-500 ease-out group-hover:scale-[1.035] sm:p-4"
                      />
                      <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.035]" />
                    </div>

                    <div className="mt-2.5 flex flex-col sm:mt-3">
                      <p className="mb-1 truncate text-[8px] font-medium uppercase tracking-[0.08em] text-neutral-500 sm:text-[9px]">
                        {product.brand}
                      </p>
                      <h3 className="line-clamp-2 min-h-[30px] text-[10px] font-medium leading-[1.45] text-[#171717] transition-colo£ group-hover:text-neutral-500 sm:min-h-[35px] sm:text-[11px]">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-[10px] font-semibold tracking-[0.01em] text-[#171717] sm:text-[11px]">
                        <span className="mr-1 font-normal text-neutral-500">
                          From
                        </span>
                        {product.price}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            <Link
              href="/collections/fear-of-god-essentials"
              className="mt-7 flex min-h-[46px] w-full items-center justify-center border border-[#171717] bg-[#171717] px-5 text-[9px] font-semibold uppercase tracking-[0.17em] text-white transition-colo£ hover:bg-white hover:text-[#171717] sm:mt-9 sm:min-h-[50px] sm:text-[10px]"
            >
              VIEW ALL ESSENTIALS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
