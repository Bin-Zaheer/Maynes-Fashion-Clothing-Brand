"use client";

import React from "react";

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: FeatureItem[] = [
  {
    id: 1,
    title: "AUTHENTICITY GUARANTEED",
    description:
      "All our products are rigorously authenticated by our expert team, so shop with confidence today",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#111111]"
      >
        {/* Shield with Checkmark */}
        <path d="M12 2.5L4.5 5.8V11.5C4.5 16.4 7.7 20.9 12 22C16.3 20.9 19.5 16.4 19.5 11.5V5.8L12 2.5Z" />
        <path d="M8.8 12.2L11 14.4L15.4 9.8" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "CLICK AND COLLECT AVAILABLE",
    description:
      "Don't want delivery? We can have your order ready for collection within minutes",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#111111]"
      >
        {/* Shopping Bag */}
        <path d="M5.5 8.5H16.5L17.2 19.5H4.8L5.5 8.5Z" />
        <path d="M8.5 8.5V6.5C8.5 5.1 9.6 4 11 4C12.4 4 13.5 5.1 13.5 6.5V8.5" />
        {/* Cursor Pointer Overlay */}
        <path
          d="M14.2 14.2L20 16.4L17.3 17.5L16.2 20.2L14.2 14.2Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "EASY RETURNS",
    description:
      "Don't stress, all orders can be returned via our quick and easy process",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#111111]"
      >
        {/* Open 3D Parcel Box */}
        <path d="M12 11.5L5.5 8.2V16.8L12 20.2L18.5 16.8V8.2L12 11.5Z" />
        <path d="M12 11.5V20.2" />
        {/* Open Flaps */}
        <path d="M5.5 8.2L3.5 6.2L10 3L12 5" />
        <path d="M18.5 8.2L20.5 6.2L14 3L12 5" />
        <path d="M5.5 8.2L12 5L18.5 8.2" />
      </svg>
    ),
  },
];

export default function Authenticity() {
  return (
    <section className="w-full border-t border-[#EAEAEA] bg-white pt-10 mt-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10 lg:gap-16">
          {features.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-4"
            >
              {/* Left Icon */}
              <div className="mt-0.5 shrink-0">
                {item.icon}
              </div>

              {/* Right Text Content */}
              <div className="flex flex-col">
                <h3 className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.11em] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[300px] text-[11px] sm:text-[12px] font-normal leading-[1.55] text-[#666666]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
