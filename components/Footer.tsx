import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaSnapchatGhost,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import type { IconType } from "react-icons";

type FooterProps = {
  brandName?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  tiktokUrl?: string;
  snapchatUrl?: string;
  contactEmail?: string;
  contactPhone?: string;
  whatsappGroupUrl?: string;
};

type FooterLinkItem = {
  label: string;
  href: string;
};

type SocialLink = {
  label: string;
  href: string;
  icon: IconType;
};

const shopLinks: FooterLinkItem[] = [
  { label: "Shop All", href: "/collections/all" },
  {
    label: "Latest Arrivals",
    href: "/latest-arrivals",
  },
  {
    label: "Clothing",
    href: "/collections/clothing",
  },
  {
    label: "Footwear",
    href: "/collections/footwear",
  },
  {
    label: "Accessories",
    href: "/collections/accessories",
  },
  { label: "Sale", href: "/sale" },
];

const categoryLinks: FooterLinkItem[] = [
  {
    label: "Hoodies & Sweatshirts",
    href: "/collections/hoodies-sweaters",
  },
  {
    label: "T-Shirts & Polos",
    href: "/collections/t-shirts-polos",
  },
  {
    label: "Jackets",
    href: "/collections/jackets",
  },
  {
    label: "Streetwear",
    href: "/collections/streetwear",
  },
  {
    label: "Tracksuits & Sets",
    href: "/collections/sets",
  },
];

const informationLinks: FooterLinkItem[] = [
  { label: "Contact Us", href: "/contact" },
  {
    label: "Delivery Information",
    href: "/policies/shipping-policy",
  },
  {
    label: "Returns & Refunds",
    href: "/policies/refund-policy",
  },
  {
    label: "Privacy Policy",
    href: "/policies/privacy-policy",
  },
  {
    label: "Terms & Conditions",
    href: "/policies/terms-of-service",
  },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLinkItem[];
}) {
  return (
    <div>
      <h3 className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-neutral-950">
        {title}
      </h3>
      <ul className="space-y-3.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-neutral-600 transition-colors duration-200 hover:text-black"
            >
              <span>{link.label}</span>
              <ArrowUpRight
                size={11}
                className="-translate-y-0.5 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({
  brandName = "MAYNES FASHION",
  instagramUrl = "https://www.instagram.com/maynesfashionuk/",
  facebookUrl,
  youtubeUrl,
  tiktokUrl,
  snapchatUrl,
  contactEmail,
  contactPhone,
  whatsappGroupUrl,
}: FooterProps) {
  const brandWords = brandName
    .trim()
    .split(/\s+/);
  const brandPrimary =
    brandWords.shift() || "MAYNES";
  const brandSecondary =
    brandWords.join(" ") || "FASHION";

  const socials: SocialLink[] = [
    ...(instagramUrl
      ? [
          {
            label: "Instagram",
            href: instagramUrl,
            icon: FaInstagram,
          },
        ]
      : []),
    ...(tiktokUrl
      ? [
          {
            label: "TikTok",
            href: tiktokUrl,
            icon: FaTiktok,
          },
        ]
      : []),
    ...(snapchatUrl
      ? [
          {
            label: "Snapchat",
            href: snapchatUrl,
            icon: FaSnapchatGhost,
          },
        ]
      : []),
    ...(facebookUrl
      ? [
          {
            label: "Facebook",
            href: facebookUrl,
            icon: FaFacebookF,
          },
        ]
      : []),
    ...(youtubeUrl
      ? [
          {
            label: "YouTube",
            href: youtubeUrl,
            icon: FaYoutube,
          },
        ]
      : []),
  ];

  return (
    <footer className="mt-10 border-t border-neutral-200 bg-white text-neutral-950">
      {/* A light retail-style discovery strip */}
      <div className="border-b border-neutral-200 bg-[#f6f6f4]"></div>

      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        {/* Main footer content */}
        <div className="grid gap-12 border-b border-neutral-200 py-12 md:py-16 lg:grid-cols-[1.2fr_2fr_1.1fr] lg:gap-12">
          {/* Brand and social */}
          <div>
            <Link
              href="/"
              aria-label={`${brandName} home`}
              className="inline-flex flex-col leading-none"
            >
              <span className="text-[27px] font-black uppercase tracking-[-0.075em] sm:text-[32px]">
                {brandPrimary}
              </span>
              <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.39em]">
                {brandSecondary}
              </span>
            </Link>

            <p className="mt-6 max-w-[285px] text-[12px] leading-6 text-neutral-600">
              A considered edit of contemporary
              clothing, streetwear and footwear.
              Discover pieces to make your own.
            </p>

            <div className="mt-7">
              <p className="mb-3 text-[9px] font-extrabold uppercase tracking-[0.16em] text-neutral-500">
                Follow Maynes
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit Maynes Fashion on ${social.label}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-800 transition-colors duration-200 hover:border-black hover:bg-black hover:text-white"
                    >
                      <Icon size={14} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Shop and customer links */}
          <div className="grid grid-cols-2 gap-x-7 gap-y-10 sm:grid-cols-3 lg:pt-1">
            <FooterColumn
              title="Shop"
              links={shopLinks}
            />
            <FooterColumn
              title="Shop by category"
              links={categoryLinks}
            />
            <FooterColumn
              title="Customer care"
              links={informationLinks}
            />
          </div>

          {/* Contact panel */}
          <div className="border-t border-neutral-200 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-neutral-500">
              Need assistance?
            </p>
            <h3 className="mt-2 text-[22px] font-black uppercase leading-[1] tracking-[-0.055em]">
              WE’RE HERE
              <br />
              TO HELP.
            </h3>
            <p className="mt-4 max-w-[260px] text-[12px] leading-6 text-neutral-600">
              For questions about products, orders
              or your shopping experience, get in
              touch.
            </p>

            <div className="mt-6 space-y-3">
              <Link
                href="/contact"
                className="group inline-flex min-h-11 w-full items-center justify-between border border-neutral-900 px-4 text-[9px] font-extrabold uppercase tracking-[0.14em] transition-colors hover:bg-neutral-900 hover:text-white"
              >
                Contact Maynes Fashion
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              {contactEmail ? (
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-2 text-[11px] font-medium text-neutral-600 transition-colors hover:text-black"
                >
                  <Mail size={13} />
                  <span className="break-all">
                    {contactEmail}
                  </span>
                </a>
              ) : null}

              {contactPhone ? (
                <a
                  href={`tel:${contactPhone.replace(/[^+\d]/g, "")}`}
                  className="block text-[11px] font-medium text-neutral-600 transition-colors hover:text-black"
                >
                  {contactPhone}
                </a>
              ) : null}

              {whatsappGroupUrl ? (
                <a
                  href={whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[11px] font-semibold text-neutral-700 transition-colors hover:text-black"
                >
                  <FaWhatsapp size={15} />
                  Join our WhatsApp community
                  <ArrowUpRight size={12} />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* Brand statement */}
        <div className="flex flex-col gap-5 border-b border-neutral-200 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-500">
              MAYNES FASHION
            </p>
            <p className="mt-2 text-[clamp(1.65rem,4vw,3.2rem)] font-black uppercase leading-[0.9] tracking-[-0.075em]">
              FIND YOUR
              <br className="sm:hidden" /> NEXT
              ROTATION.
            </p>
          </div>
          <Link
            href="/collections/all"
            className="group inline-flex w-fit items-center gap-3 border-b border-black pb-2 text-[9px] font-extrabold uppercase tracking-[0.16em]"
          >
            Explore the collection
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Legal and bottom line */}
        <div className="flex flex-col gap-4 py-6 text-[9px] font-semibold uppercase tracking-[0.1em] text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {brandName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/policies/privacy-policy"
              className="transition-colors hover:text-black"
            >
              Privacy
            </Link>
            <Link
              href="/policies/terms-of-service"
              className="transition-colors hover:text-black"
            >
              Terms
            </Link>
            <Link
              href="/policies/refund-policy"
              className="transition-colors hover:text-black"
            >
              Returns
            </Link>
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-neutral-900"
            >
              Back to shop
              <ArrowUpRight
                size={12}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
