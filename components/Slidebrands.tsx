"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";

interface BrandItem {
  id: number;
  title: string;
  href: string;
  image: string;
}

const brands: BrandItem[] = [
  {
    id: 1,
    title: "SUAVO LONDON",
    image:
      "https://suavolondon.com/cdn/shop/files/Gray_tracksuit.png?v=1760632703",
    href: "/collections/suavo-london",
  },
  {
    id: 2,
    title: "PLAYERS ONLY",
    image:
      "https://playersonlyclo.com/cdn/shop/products/image_8479660a-ccdd-4183-b5db-58b8caf4f139.jpg?v=1738102400&width=1946",
    href: "/collections/players-only",
  },
  {
    id: 3,
    title: "LOMONACO",
    image:
      "https://www.houseofnames.com/prod-img/213-128-92/lomonaco-family-italian-520px-hood.webp",
    href: "/collections/lomonaco",
  },
  {
    id: 4,
    title: "ARCHIVE STUDIO",
    image:
      "https://archivestudio.us/cdn/shop/files/IMG-4169.webp?v=1771922388&width=3840",
    href: "/collections/archive-studio",
  },
  {
    id: 5,
    title: "NOIR COLLECTIVE",
    image:
      "https://hourscollection.com/cdn/shop/files/0A4A2967-Edit_800x.jpg?v=1715838213",
    href: "/collections/noir-collective",
  },
];

export default function Slidebrands() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const isMouseDown = useRef(false);
  const hasDragged = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  const [isDragging, setIsDragging] =
    useState(false);

  const [progress, setProgress] = useState({
    left: 0,
    width: 100,
  });

  // Calculate the visible slider position.
  const updateProgress = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;

    const maxScroll =
      element.scrollWidth - element.clientWidth;

    if (maxScroll <= 1) {
      setProgress({ left: 0, width: 100 });
      return;
    }

    const visibleWidth =
      (element.clientWidth /
        element.scrollWidth) *
      100;

    const thumbWidth = Math.min(
      100,
      Math.max(12, visibleWidth),
    );

    const scrollPercentage =
      element.scrollLeft / maxScroll;

    setProgress({
      width: thumbWidth,
      left: scrollPercentage * (100 - thumbWidth),
    });
  }, []);

  useEffect(() => {
    updateProgress();

    window.addEventListener(
      "resize",
      updateProgress,
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateProgress,
      );
    };
  }, [updateProgress]);

  // Start desktop mouse dragging.
  const handleMouseDown = (
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (event.button !== 0) return;

    const element = scrollRef.current;
    if (!element) return;

    isMouseDown.current = true;
    hasDragged.current = false;

    startX.current = event.clientX;
    startScrollLeft.current = element.scrollLeft;

    setIsDragging(true);
  };

  // Drag the slider horizontally.
  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (!isMouseDown.current) return;

    const element = scrollRef.current;
    if (!element) return;

    const distance =
      event.clientX - startX.current;

    if (Math.abs(distance) > 5) {
      hasDragged.current = true;
      event.preventDefault();

      element.scrollLeft =
        startScrollLeft.current - distance;
    }
  };

  // Stop dragging.
  const handleMouseUp = () => {
    if (!isMouseDown.current) return;

    isMouseDown.current = false;
    setIsDragging(false);

    updateProgress();
  };

  // Prevent opening a collection after dragging.
  const handleClickCapture = (
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (hasDragged.current) {
      event.preventDefault();
      event.stopPropagation();
      hasDragged.current = false;
    }
  };

  // Support horizontal scrolling with Shift + mouse wheel.
  const handleWheel = (
    event: React.WheelEvent<HTMLDivElement>,
  ) => {
    if (
      event.shiftKey &&
      Math.abs(event.deltaY) >
        Math.abs(event.deltaX)
    ) {
      event.currentTarget.scrollLeft +=
        event.deltaY;

      event.preventDefault();
    }
  };

  return (
    <section className="w-full overflow-hidden bg-[#FAFAFA] py-6 md:py-9">
      <div className="mx-auto w-full max-w-[1440px]">
        {/* BRAND SLIDER */}
        <div
          ref={scrollRef}
          onScroll={updateProgress}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClickCapture={handleClickCapture}
          onWheel={handleWheel}
          onDragStart={(event) =>
            event.preventDefault()
          }
          aria-label="Explore fashion brands"
          className={`no-scrollbar flex w-full snap-x snap-mandatory items-start gap-3.5 overflow-x-auto overscroll-x-contain px-5 pb-2 sm:gap-5 sm:px-8 lg:gap-6 lg:px-10 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? "cursor-grabbing select-none"
              : "cursor-grab"
          }`}
        >
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={brand.href}
              draggable={false}
              onDragStart={(event) =>
                event.preventDefault()
              }
              className="group w-[44%] flex-none snap-start sm:w-[32%] md:w-[28%] lg:w-[23.5%] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              {/* BRAND IMAGE */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#EEEEEC]">
                <img
                  src={brand.image}
                  alt={`${brand.title} collection`}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out ${
                    isDragging
                      ? ""
                      : "group-hover:scale-[1.045]"
                  }`}
                />

                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.04]" />
              </div>

              {/* BRAND DETAILS */}
              <div className="mt-3 flex flex-col">
                <h3 className="truncate text-[12px] font-medium uppercase tracking-[0.09em] text-[#171717] sm:text-[13px]">
                  {brand.title}
                </h3>

                <span className="mt-1.5 text-[11px] font-normal tracking-[0.02em] text-[#777777] transition-colors duration-300 group-hover:text-black">
                  Shop Now
                </span>

                <span className="mt-2 h-px w-0 bg-black transition-all duration-500 group-hover:w-full" />
              </div>
            </Link>
          ))}
        </div>

        {/* SLIDER PROGRESS */}
        <div className="mt-5 px-5 sm:px-8 lg:px-10">
          <div
            className="relative h-[2px] w-full overflow-hidden bg-[#E9E9E9]"
            role="progressbar"
            aria-label="Brand slider progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(
              progress.left,
            )}
          >
            <div
              className="absolute inset-y-0 bg-[#444444] transition-[left,width] duration-150 ease-out"
              style={{
                width: `${progress.width}%`,
                left: `${progress.left}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
