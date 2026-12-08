"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
// import {
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

interface CategoryItem {
  id: number;
  title: string;
  href: string;
  image: string;
}

// Keep this list aligned with the Shopify collection handles available in the store.
// The extra brand shortcuts give the row the depth of a multi-brand fashion retailer.
const categories: CategoryItem[] = [
  {
    id: 1,
    title: "Latest Arrivals",
    href: "/latest-arrivals",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 2,
    title: "Clothing",
    href: "/collections/clothing",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 3,
    title: "Footwear",
    href: "/collections/footwear",
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 4,
    title: "Accessories",
    href: "/collections/accessories",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 5,
    title: "Watches",
    href: "/collections/watches",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 6,
    title: "Trainers",
    href: "/collections/trainers",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 7,
    title: "Jackets",
    href: "/collections/jackets",
    image:
      "https://do2padres.com/cdn/shop/files/1252114008-60_3_1200x.png?v=1770646478",
  },
  {
    id: 8,
    title: "Hoodies",
    href: "/collections/hoodies-sweaters",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 9,
    title: "Tracksuits",
    href: "/collections/sets",
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 10,
    title: "T-Shirts",
    href: "/collections/t-shirts-polos",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 11,
    title: "Sweatpants",
    href: "/collections/sweatpants",
    image:
      "https://us.organicbasics.com/cdn/shop/files/dg_organic_basics-men-organic_cotton-weekend-joggers-black-studio-1.jpg?v=1753273397&width=533",
  },
  {
    id: 12,
    title: "Bags",
    href: "/collections/bags",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 13,
    title: "Fragrance",
    href: "/collections/fragrance",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 14,
    title: "Nike",
    href: "/collections/nike",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 15,
    title: "Jordan",
    href: "/collections/jordan",
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 16,
    title: "Adidas",
    href: "/collections/adidas",
    image:
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 17,
    title: "New Balance",
    href: "/collections/new-balance",
    image:
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 18,
    title: "ASICS",
    href: "/collections/asics",
    image:
      "https://i0.wp.com/blog.afew-store.com/wp-content/uploads/2020/12/Asics-BLog.jpg?fit=2400%2C1600&ssl=1",
  },
  {
    id: 19,
    title: "Saucony",
    href: "/collections/saucony",
    image:
      "https://brooklynstore.com.ua/content/images/9/originalnye-krossovki-saucony-shadow-original-vintage-s70424-2-0-30184299622972.jpg",
  },
  {
    id: 20,
    title: "Nike P-6000",
    href: "/collections/nike-p-6000",
    image:
      "https://images.novelship.com/product-lookbook/31448107448-1751287858187.png?auto=format%2Ccompress",
  },
  {
    id: 21,
    title: "Essentials",
    href: "/collections/essentials",
    image:
      "https://afewvibe.com/cdn/shop/files/fear-of-god-essentials-fleece-hoodie-ii-desert-sand-9620055.jpg?v=1781516947&width=2048",
  },
  {
    id: 22,
    title: "Represent",
    href: "/collections/represent",
    image:
      "https://www.datocms-assets.com/24293/1702288804-s1_heatmvmnt_banner.png?fm=jpg&max-h=420&max-w=645",
  },
  {
    id: 23,
    title: "Corteiz",
    href: "/collections/corteiz",
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 24,
    title: "Trapstar",
    href: "/collections/trapstar",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 25,
    title: "Stone Island",
    href: "/collections/stone-island",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 26,
    title: "Supreme",
    href: "/collections/supreme",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 27,
    title: "Hermès",
    href: "/collections/hermes",
    image:
      "https://secondhandbags.ch/cdn/shop/collections/Screenshot_2026-04-08_at_14.33.53_2048x2048.png?v=1775651794",
  },
  {
    id: 28,
    title: "Loro Piana",
    href: "/collections/loro-piana",
    image:
      "https://product.hstatic.net/200000456445/product/ts_giay-nam-loro-piana-tennis-walk-sneaker-tundra-green-fan8505-511z-1_71ff66927bb8477598f97c6bbb3b21a8.jpg",
  },
  {
    id: 29,
    title: "Dior",
    href: "/collections/dior",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 30,
    title: "Louis Vuitton",
    href: "/collections/louis-vuitton",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 31,
    title: "Goyard",
    href: "/collections/goyard",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 32,
    title: "Cartier",
    href: "/collections/cartier",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 33,
    title: "Suave London",
    href: "/collections/suave-london",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: 34,
    title: "Reef",
    href: "/collections/reef",
    image:
      "https://www.reef.com/cdn/shop/files/PDP-CJ2814-PDPALT-2.webp?v=1758824175&width=904",
  },
];

export default function Stories() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const draggedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const animationRef = useRef<number | null>(
    null,
  );

  const [isDragging, setIsDragging] =
    useState(false);
  const [canScrollLeft, setCanScrollLeft] =
    useState(false);
  const [canScrollRight, setCanScrollRight] =
    useState(false);

  const updateScrollState = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    setCanScrollLeft(slider.scrollLeft > 4);
    setCanScrollRight(
      slider.scrollLeft + slider.clientWidth <
        slider.scrollWidth - 4,
    );
  }, []);

  useEffect(() => {
    updateScrollState();
    const slider = sliderRef.current;
    if (!slider) return;

    const observer = new ResizeObserver(
      updateScrollState,
    );
    observer.observe(slider);
    window.addEventListener(
      "resize",
      updateScrollState,
    );

    return () => {
      observer.disconnect();
      window.removeEventListener(
        "resize",
        updateScrollState,
      );
      if (animationRef.current !== null) {
        cancelAnimationFrame(
          animationRef.current,
        );
      }
    };
  }, [updateScrollState]);

  const scrollStories = (
    direction: "left" | "right",
  ) => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollBy({
      left:
        direction === "right"
          ? slider.clientWidth * 0.72
          : -slider.clientWidth * 0.72,
      behavior: "smooth",
    });
  };

  const startMomentum = () => {
    const element = sliderRef.current;
    if (!element) return;
    if (animationRef.current !== null)
      cancelAnimationFrame(animationRef.current);

    let velocity = velocityRef.current;
    const animate = () => {
      const slider = sliderRef.current;
      if (!slider || Math.abs(velocity) < 0.025) {
        animationRef.current = null;
        updateScrollState();
        return;
      }
      velocity *= 0.94;
      slider.scrollLeft += velocity * 16;
      animationRef.current =
        requestAnimationFrame(animate);
    };
    animationRef.current =
      requestAnimationFrame(animate);
  };

  const handleMouseDown = (
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (!sliderRef.current || event.button !== 0)
      return;
    if (animationRef.current !== null) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    draggingRef.current = true;
    draggedRef.current = false;
    startXRef.current = event.clientX;
    lastXRef.current = event.clientX;
    startScrollRef.current =
      sliderRef.current.scrollLeft;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    setIsDragging(true);
  };

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (
      !draggingRef.current ||
      !sliderRef.current
    )
      return;
    const distance =
      event.clientX - startXRef.current;
    if (Math.abs(distance) > 4) {
      draggedRef.current = true;
      event.preventDefault();
      sliderRef.current.scrollLeft =
        startScrollRef.current - distance;
      const now = performance.now();
      const elapsed = Math.max(
        1,
        now - lastTimeRef.current,
      );
      velocityRef.current = Math.max(
        -2,
        Math.min(
          2,
          -(event.clientX - lastXRef.current) /
            elapsed,
        ),
      );
      lastXRef.current = event.clientX;
      lastTimeRef.current = now;
      updateScrollState();
    }
  };

  const handleMouseUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (draggedRef.current) startMomentum();
  };

  return (
    <section className="relative m-0 w-full border-b border-black/[0.07] bg-white">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-8">
        <div className="relative py-1.5 sm:py-2">
          <div
            ref={sliderRef}
            onScroll={updateScrollState}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onDragStart={(event) =>
              event.preventDefault()
            }
            aria-label="Shop Maynes Fashion collections and brands"
            className={`flex w-full min-w-0 items-start gap-1.5 overflow-x-auto overscroll-x-contain scroll-smooth py-0.5 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden ${
              isDragging
                ? "cursor-grabbing select-none"
                : "cursor-grab"
            }`}
          >
            {categories.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                draggable={false}
                onClick={(event) => {
                  if (draggedRef.current) {
                    event.preventDefault();
                    draggedRef.current = false;
                  }
                }}
                className="group flex w-[61px] shrink-0 flex-col items-center gap-[3px] px-0.5 py-0.5 sm:w-[66px]"
              >
                <span className="relative block h-[48px] w-[43px] shrink-0 overflow-hidden rounded-[2px] border border-black/[0.07] bg-[#f3f3f1]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full select-none object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </span>
                <span className="w-full truncate text-center text-[8px] font-semibold uppercase leading-[1.15] tracking-[0.01em] text-black/80 group-hover:text-black sm:text-[8.5px]">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>

          {/* {canScrollLeft && (
            <button
              type="button"
              onClick={() =>
                scrollStories("left")
              }
              aria-label="Scroll stories left"
              className="absolute left-0 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/95 text-black shadow-sm transition hover:bg-black hover:text-white lg:flex"
            >
              <ChevronLeft size={15} />
            </button>
          )}
          {canScrollRight && (
            <button
              type="button"
              onClick={() =>
                scrollStories("right")
              }
              aria-label="Scroll stories right"
              className="absolute right-0 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/95 text-black shadow-sm transition hover:bg-black hover:text-white lg:flex"
            >
              <ChevronRight size={15} />
            </button>
          )} */}
        </div>
      </div>
    </section>
  );
}
