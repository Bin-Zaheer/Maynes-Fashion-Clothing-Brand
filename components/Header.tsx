"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  LoaderCircle,
  Menu,
  Search,
  UserRound,
  X,
} from "lucide-react";
// Keep the existing cart trigger commented until the cart drawer is ready to be enabled.
// import { ShopifyCartTrigger } from "./ShopifyCartProvider";

type MegaMenuColumn = {
  heading: string;
  links: { label: string; href: string }[];
};

type NavItem = {
  label: string;
  href: string;
  isSale?: boolean;
  megaMenu?: {
    columns: MegaMenuColumn[];
    featured: {
      title: string;
      subtitle: string;
      href: string;
      tag: string;
    };
  };
};

type SearchProduct = {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  availableForSale: boolean;
  featuredImage: {
    url: string;
    altText: string | null;
  } | null;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
};

type SearchResponse = {
  products?: SearchProduct[];
  error?: string;
};

type HeaderCustomer = {
  displayName: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  imageUrl: string | null;
};

type AccountResponse = {
  authenticated?: boolean;
  customer?: HeaderCustomer;
};

const navItems: NavItem[] = [
  {
    label: "NEW IN",
    href: "/latest-arrivals",
  },
  {
    label: "CLOTHING",
    href: "/collections",
    megaMenu: {
      columns: [
        {
          heading: "SHOP CLOTHING",
          links: [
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
              label: "Matching Sets",
              href: "/collections/sets",
            },
          ],
        },
      ],
      featured: {
        title: "THE LATEST EDIT",
        subtitle:
          "Discover new-season clothing and standout everyday pieces.",
        href: "/collections",
        tag: "MAYNES FASHION",
      },
    },
  },
  {
    label: "FOOTWEAR",
    href: "/collections/footwear",
  },
  {
    label: "SALE",
    href: "/sale",
    isSale: true,
  },
];

function formatMoney(value: {
  amount: string;
  currencyCode: string;
}) {
  const amount = Number(value.amount);
  if (!Number.isFinite(amount))
    return `${value.amount} ${value.currencyCode}`;

  try {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: value.currencyCode,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${value.amount} ${value.currencyCode}`;
  }
}

export default function Header() {
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);
  const accountMenuRef =
    useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] =
    useState("");
  const [searchFocused, setSearchFocused] =
    useState(false);
  const [searchResults, setSearchResults] =
    useState<SearchProduct[]>([]);
  const [searchLoading, setSearchLoading] =
    useState(false);
  const [searchError, setSearchError] = useState<
    string | null
  >(null);

  const [activeMenu, setActiveMenu] = useState<
    string | null
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);
  const [accountCustomer, setAccountCustomer] =
    useState<HeaderCustomer | null>(null);
  const [
    accountStatusChecked,
    setAccountStatusChecked,
  ] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] =
    useState(false);

  const currentMegaMenu = useMemo(
    () =>
      navItems.find(
        (item) => item.label === activeMenu,
      )?.megaMenu,
    [activeMenu],
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadCustomerSession() {
      try {
        const response = await fetch(
          "/api/auth/shopify/status",
          {
            method: "GET",
            cache: "no-store",
            credentials: "same-origin",
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          setAccountCustomer(null);
          return;
        }

        const payload =
          (await response.json()) as AccountResponse;
        setAccountCustomer(
          payload.authenticated &&
            payload.customer
            ? payload.customer
            : null,
        );
      } catch {
        if (!controller.signal.aborted)
          setAccountCustomer(null);
      } finally {
        if (!controller.signal.aborted)
          setAccountStatusChecked(true);
      }
    }

    void loadCustomerSession();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const query = searchQuery.trim();

    if (!searchFocused || query.length < 2) {
      setSearchResults([]);
      setSearchLoading(false);
      setSearchError(null);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setSearchLoading(true);
      setSearchError(null);

      try {
        const response = await fetch(
          `/api/shopify/search?q=${encodeURIComponent(query)}`,
          {
            method: "GET",
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const payload =
          (await response.json()) as SearchResponse;
        if (!response.ok) {
          throw new Error(
            payload.error ||
              "Product search is unavailable.",
          );
        }

        setSearchResults(
          Array.isArray(payload.products)
            ? payload.products
            : [],
        );
      } catch (error) {
        if (controller.signal.aborted) return;
        setSearchResults([]);
        setSearchError(
          error instanceof Error
            ? error.message
            : "Unable to search products.",
        );
      } finally {
        if (!controller.signal.aborted)
          setSearchLoading(false);
      }
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery, searchFocused]);

  useEffect(() => {
    function handleClickOutside(
      event: MouseEvent,
    ) {
      const target = event.target as Node;

      if (
        searchRef.current &&
        !searchRef.current.contains(target)
      ) {
        setSearchFocused(false);
      }

      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(target)
      ) {
        setAccountMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setSearchFocused(false);
      setActiveMenu(null);
      setMobileMenuOpen(false);
      setAccountMenuOpen(false);
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside,
    );
    document.addEventListener(
      "keydown",
      handleEscape,
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
      document.removeEventListener(
        "keydown",
        handleEscape,
      );
    };
  }, []);

  const submitSearch = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query.length < 2) return;

    setSearchFocused(false);
    setMobileMenuOpen(false);
    router.push(
      `/search?q=${encodeURIComponent(query)}`,
    );
  };

  const submitSearchFromButton = () => {
    const query = searchQuery.trim();
    if (query.length < 2) return;

    setSearchFocused(false);
    router.push(
      `/search?q=${encodeURIComponent(query)}`,
    );
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setActiveMenu(null);
    setSearchFocused(false);
  };

  const showSearchDropdown =
    searchFocused &&
    searchQuery.trim().length >= 2;

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setSearchError(null);
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-black/10 bg-white text-[#171717] shadow-[0_3px_18px_rgba(0,0,0,0.025)]"
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* Slim brand strip */}

      {/* MAYNES FASHION — AUTO-SLIDING ANNOUNCEMENT BAR */}
      <div
        className="relative z-[60] w-full overflow-hidden border-b border-white/10 bg-black text-white"
        aria-label="Maynes Fashion announcements"
      >
        <div className="flex h-[30px] items-center overflow-hidden sm:h-[32px]">
          <div className="maynes-announcement-track flex w-max shrink-0 items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center"
                aria-hidden={copy === 1}
              >
                {[
                  "CLOTHING · FOOTWEAR · ACCESSORIES",
                  "THE MAYNES FASHION EDIT",
                  "DISCOVER THE LATEST ARRIVALS",
                  "EXPLORE YOUR STYLE",
                ].map((message, index) => (
                  <div
                    key={`${copy}-${index}`}
                    className="flex shrink-0 items-center gap-7 px-5 sm:gap-10 sm:px-8"
                  >
                    <span className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.16em] text-white sm:text-[9px] sm:tracking-[0.2em]">
                      {message}
                    </span>

                    <span className="text-[8px] text-white/50">
                      ✳
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          .maynes-announcement-track {
            animation: maynes-marquee 32s linear
              infinite;
            will-change: transform;
          }

          .maynes-announcement-track:hover {
            animation-play-state: paused;
          }

          @keyframes maynes-marquee {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .maynes-announcement-track {
              animation: none;
            }
          }
        `}</style>
      </div>

      {/* Main brand header */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <div className="grid min-h-[76px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 md:min-h-[92px]">
          {/* Left: mobile menu and desktop search */}
          <div className="flex min-w-0 items-center justify-start">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(
                  (open) => !open,
                );
                setActiveMenu(null);
              }}
              className="-ml-2 flex h-10 w-10 items-center justify-center transition-colors hover:bg-black hover:text-white lg:hidden"
              aria-label={
                mobileMenuOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X size={21} strokeWidth={1.7} />
              ) : (
                <Menu
                  size={21}
                  strokeWidth={1.7}
                />
              )}
            </button>

            <div
              ref={searchRef}
              className="relative hidden w-full max-w-[300px] lg:block"
            >
              <form
                onSubmit={submitSearch}
                className="flex items-center gap-3 border-b border-black/35 pb-2 transition-colors focus-within:border-black"
              >
                <Search
                  size={17}
                  strokeWidth={1.6}
                  className="shrink-0"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() =>
                    setSearchFocused(true)
                  }
                  onChange={(event) =>
                    setSearchQuery(
                      event.target.value,
                    )
                  }
                  placeholder="Search clothing, footwear..."
                  aria-label="Search Maynes Fashion products"
                  className="min-w-0 flex-1 bg-transparent text-[11px] font-medium tracking-[0.025em] outline-none placeholder:text-black/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className="text-black/45 transition-colors hover:text-black"
                  >
                    <X size={14} />
                  </button>
                )}
              </form>

              {showSearchDropdown && (
                <div className="absolute left-0 top-full z-[90] mt-3 w-[min(440px,calc(100vw-32px))] border border-black/10 bg-white shadow-[0_22px_60px_rgba(0,0,0,0.14)]">
                  <div className="flex items-center justify-between border-b border-black/[0.08] px-4 py-3">
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-black/40">
                        Maynes Fashion search
                      </p>
                      <p className="mt-1 text-[11px] font-semibold">
                        Results for “
                        {searchQuery.trim()}”
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setSearchFocused(false)
                      }
                      aria-label="Close search results"
                      className="flex h-8 w-8 items-center justify-center border border-black/10 transition-colors hover:bg-black hover:text-white"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  {searchLoading ? (
                    <div className="flex items-center justify-center gap-3 px-5 py-9 text-[9px] font-bold uppercase tracking-[0.16em] text-black/45">
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                      />{" "}
                      Searching products
                    </div>
                  ) : searchError ? (
                    <p className="px-5 py-7 text-center text-[11px] text-black/60">
                      {searchError}
                    </p>
                  ) : searchResults.length > 0 ? (
                    <>
                      <ul className="divide-y divide-black/[0.07]">
                        {searchResults
                          .slice(0, 6)
                          .map((product) => (
                            <li key={product.id}>
                              <Link
                                href={`/products/${product.handle}`}
                                onClick={() =>
                                  setSearchFocused(
                                    false,
                                  )
                                }
                                className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[#f7f6f3]"
                              >
                                <div className="h-[66px] w-[55px] shrink-0 overflow-hidden border border-black/[0.07] bg-[#f7f6f3]">
                                  {product.featuredImage ? (
                                    <img
                                      src={
                                        product
                                          .featuredImage
                                          .url
                                      }
                                      alt={
                                        product
                                          .featuredImage
                                          .altText ||
                                        product.title
                                      }
                                      className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                                    />
                                  ) : (
                                    <div className="flex h-full items-center justify-center text-[7px] font-semibold uppercase text-black/30">
                                      No image
                                    </div>
                                  )}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-black/40">
                                    {product.vendor ||
                                      "Maynes Fashion"}
                                  </p>
                                  <p className="mt-1 line-clamp-2 text-[11px] font-semibold leading-4 group-hover:opacity-60">
                                    {
                                      product.title
                                    }
                                  </p>
                                  <div className="mt-1 flex items-center gap-2">
                                    <p className="text-[10px] font-semibold">
                                      {formatMoney(
                                        product
                                          .priceRange
                                          .minVariantPrice,
                                      )}
                                    </p>
                                    {!product.availableForSale && (
                                      <span className="text-[8px] font-semibold uppercase tracking-[0.1em] text-black/40">
                                        Sold out
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <ArrowUpRight
                                  size={15}
                                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                              </Link>
                            </li>
                          ))}
                      </ul>
                      <button
                        type="button"
                        onClick={
                          submitSearchFromButton
                        }
                        className="flex w-full items-center justify-between border-t border-black/10 bg-[#171717] px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.17em] text-white transition-colors hover:bg-[#333]"
                      >
                        View all search results{" "}
                        <ArrowUpRight size={14} />
                      </button>
                    </>
                  ) : (
                    <p className="px-5 py-8 text-center text-[11px] text-black/50">
                      No products found. Try
                      another search.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Centre wordmark */}
          <Link
            href="/"
            aria-label="Maynes Fashion home"
            className="group justify-self-center text-center leading-none"
          >
            <span className="block whitespace-nowrap text-[19px] font-black uppercase tracking-[-0.075em] text-[#171717] transition-opacity group-hover:opacity-65 sm:text-[24px] md:text-[29px]">
              MAYNES
            </span>
            <span className="mt-[5px] block pl-[0.34em] text-[8px] font-semibold uppercase tracking-[0.48em] text-black/75 sm:text-[9px] md:text-[10px]">
              FASHION
            </span>
            <span className="mx-auto mt-[9px] block h-[2px] w-7 bg-black transition-all duration-300 group-hover:w-12" />
          </Link>

          {/* Right: customer account */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            {!accountStatusChecked ? (
              <div
                aria-hidden="true"
                className="h-10 w-10"
              />
            ) : accountCustomer ? (
              <div
                ref={accountMenuRef}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() =>
                    setAccountMenuOpen(
                      (open) => !open,
                    )
                  }
                  aria-label={`Open account menu for ${accountCustomer.displayName}`}
                  aria-haspopup="menu"
                  aria-expanded={accountMenuOpen}
                  className="group inline-flex h-10 items-center gap-2 border border-transparent px-1.5 text-black transition-colors hover:border-black/10 hover:bg-[#f7f6f3] sm:px-2"
                >
                  {accountCustomer.imageUrl ? (
                    <img
                      src={
                        accountCustomer.imageUrl
                      }
                      alt=""
                      className="h-8 w-8 rounded-full border border-black/10 object-cover"
                    />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#171717] text-[10px] font-bold uppercase text-white">
                      {(
                        accountCustomer
                          .firstName?.[0] ||
                        accountCustomer
                          .displayName[0] ||
                        "A"
                      ).toUpperCase()}
                      {(
                        accountCustomer
                          .lastName?.[0] || ""
                      ).toUpperCase()}
                    </span>
                  )}
                  <span className="hidden max-w-[110px] truncate text-[9px] font-bold uppercase tracking-[0.1em] sm:block">
                    {accountCustomer.firstName ||
                      accountCustomer.displayName.split(
                        " ",
                      )[0] ||
                      "Account"}
                  </span>
                  <ChevronDown
                    size={13}
                    className={`hidden transition-transform sm:block ${accountMenuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {accountMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full z-[95] mt-3 w-[min(280px,calc(100vw-28px))] border border-black/10 bg-white text-black shadow-[0_20px_50px_rgba(0,0,0,0.14)]"
                  >
                    <div className="border-b border-black/[0.07] px-4 py-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.1em]">
                        {
                          accountCustomer.displayName
                        }
                      </p>
                      {accountCustomer.email && (
                        <p className="mt-1 break-all text-[10px] text-black/50">
                          {accountCustomer.email}
                        </p>
                      )}
                      <p className="mt-2 text-[8px] font-semibold uppercase tracking-[0.14em] text-black/35">
                        Customer account
                      </p>
                    </div>
                    <Link
                      href="/account"
                      role="menuitem"
                      onClick={() =>
                        setAccountMenuOpen(false)
                      }
                      className="flex items-center justify-between px-4 py-3 text-[9px] font-bold uppercase tracking-[0.13em] transition-colors hover:bg-[#f7f6f3]"
                    >
                      My account{" "}
                      <ArrowUpRight size={13} />
                    </Link>
                    <Link
                      href="/account#orders"
                      role="menuitem"
                      onClick={() =>
                        setAccountMenuOpen(false)
                      }
                      className="flex items-center justify-between border-t border-black/[0.07] px-4 py-3 text-[9px] font-bold uppercase tracking-[0.13em] transition-colors hover:bg-[#f7f6f3]"
                    >
                      My orders{" "}
                      <ArrowUpRight size={13} />
                    </Link>
                    <a
                      href="/api/auth/shopify/logout"
                      role="menuitem"
                      className="flex items-center justify-between border-t border-black/[0.07] px-4 py-3 text-[9px] font-bold uppercase tracking-[0.13em] text-black/60 transition-colors hover:bg-[#f7f6f3] hover:text-black"
                    >
                      Sign out{" "}
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/api/auth/shopify/login?returnTo=%2Faccount"
                aria-label="Login to your Maynes Fashion account"
                title="Login to your account"
                className="flex h-10 w-10 items-center justify-center transition-colors hover:bg-[#171717] hover:text-white"
              >
                <UserRound
                  size={19}
                  strokeWidth={1.5}
                />
              </Link>
            )}
            {/* <ShopifyCartTrigger className="[&_span:first-child]:h-10 [&_span:first-child]:w-10 [&_span:first-child]:border-0 [&_span:first-child]:transition-colors [&_span:first-child:hover]:bg-black [&_span:first-child:hover]:text-white" /> */}
          </div>
        </div>
      </div>

      {/* Desktop navigation */}
      <nav
        aria-label="Main navigation"
        className="relative hidden border-t border-black/[0.07] lg:block"
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-center gap-8 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:gap-11">
          {navItems.map((item) => {
            const isActive =
              activeMenu === item.label;

            return (
              <div
                key={item.label}
                className="relative shrink-0"
                onMouseEnter={() =>
                  setActiveMenu(
                    item.megaMenu
                      ? item.label
                      : null,
                  )
                }
              >
                <Link
                  href={item.href}
                  aria-haspopup={
                    item.megaMenu
                      ? "true"
                      : undefined
                  }
                  aria-expanded={
                    item.megaMenu
                      ? isActive
                      : undefined
                  }
                  className={`group relative flex items-center gap-1.5 py-[16px] text-[9px] font-bold uppercase tracking-[0.17em] transition-colors xl:text-[10px] ${
                    item.isSale
                      ? "text-[#9b2525] hover:text-black"
                      : "text-black/70 hover:text-black"
                  }`}
                >
                  {item.label}
                  {item.megaMenu && (
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${isActive ? "rotate-180" : ""}`}
                    />
                  )}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-black transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </Link>
              </div>
            );
          })}
        </div>

        {currentMegaMenu && (
          <div className="absolute left-1/2 top-full z-[80] w-screen max-w-[1600px] -translate-x-1/2 border-y border-black/10 bg-white shadow-[0_24px_55px_rgba(0,0,0,0.11)]">
            <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)_minmax(280px,0.85fr)] gap-16 px-10 py-9 xl:px-16">
              {currentMegaMenu.columns.map(
                (column) => (
                  <div key={column.heading}>
                    <h3 className="mb-6 text-[9px] font-bold uppercase tracking-[0.22em] text-black/40">
                      {column.heading}
                    </h3>
                    <ul className="grid grid-cols-2 gap-x-12 gap-y-4">
                      {column.links.map(
                        (link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() =>
                                setActiveMenu(
                                  null,
                                )
                              }
                              className="group inline-flex items-center gap-2 text-[12px] font-medium text-black/75 transition-colors hover:text-black"
                            >
                              {link.label}
                              <ArrowUpRight
                                size={12}
                                className="opacity-0 transition-opacity group-hover:opacity-100"
                              />
                            </Link>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                ),
              )}
              <Link
                href={
                  currentMegaMenu.featured.href
                }
                onClick={() =>
                  setActiveMenu(null)
                }
                className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden bg-[#000000] p-7 text-[#171717] transition-colors hover:bg-[#181818]"
              >
                <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-white">
                  {currentMegaMenu.featured.tag}
                </span>
                <div>
                  <h3 className="max-w-[320px] text-[29px] font-black uppercase leading-[0.95] tracking-[-0.065em] text-white">
                    {
                      currentMegaMenu.featured
                        .title
                    }
                  </h3>
                  <p className="mt-3 max-w-[280px] text-[10px] leading-5 text-white">
                    {
                      currentMegaMenu.featured
                        .subtitle
                    }
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
                    Explore clothing{" "}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-10 -right-2 text-[112px] font-black leading-none tracking-[-0.12em] text-black/[0.035]"
                >
                  MF
                </span>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-black/10 bg-white lg:hidden">
          <div className="max-h-[calc(100dvh-76px)] overflow-y-auto px-5 py-5">
            <form
              onSubmit={submitSearch}
              className="mb-5 flex items-center gap-3 border-b border-black/70 pb-3"
            >
              <Search
                size={17}
                strokeWidth={1.6}
              />
              <input
                type="text"
                value={searchQuery}
                onFocus={() =>
                  setSearchFocused(true)
                }
                onChange={(event) =>
                  setSearchQuery(
                    event.target.value,
                  )
                }
                placeholder="Search clothing, footwear..."
                aria-label="Search Maynes Fashion products"
                className="w-full bg-transparent text-[12px] outline-none placeholder:text-black/40"
              />
              {searchLoading && (
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
              )}
              <button
                type="submit"
                aria-label="Submit search"
                className="text-[9px] font-bold uppercase tracking-[0.15em]"
              >
                Go
              </button>
            </form>

            {showSearchDropdown && (
              <div className="mb-6 border border-black/10">
                {searchLoading ? (
                  <p className="px-4 py-4 text-[10px] text-black/50">
                    Searching products...
                  </p>
                ) : searchError ? (
                  <p className="px-4 py-4 text-[10px] text-black/60">
                    {searchError}
                  </p>
                ) : searchResults.length ? (
                  searchResults
                    .slice(0, 4)
                    .map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.handle}`}
                        onClick={closeMobileMenu}
                        className="flex items-center gap-3 border-b border-black/[0.07] px-3 py-3 last:border-b-0"
                      >
                        <div className="h-12 w-10 shrink-0 border border-black/[0.07] bg-[#f7f6f3]">
                          {product.featuredImage && (
                            <img
                              src={
                                product
                                  .featuredImage
                                  .url
                              }
                              alt={
                                product
                                  .featuredImage
                                  .altText ||
                                product.title
                              }
                              className="h-full w-full object-contain"
                            />
                          )}
                        </div>
                        <span className="min-w-0 flex-1 text-[10px] font-semibold leading-4">
                          {product.title}
                        </span>
                        <ArrowUpRight size={13} />
                      </Link>
                    ))
                ) : (
                  <p className="px-4 py-4 text-[10px] text-black/50">
                    No matching products found.
                  </p>
                )}
              </div>
            )}

            <div className="divide-y divide-black/[0.08]">
              {navItems.map((item) => {
                const isExpanded =
                  activeMenu === item.label;

                return (
                  <div
                    key={item.label}
                    className="py-1"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={`flex-1 py-3.5 text-[11px] font-bold uppercase tracking-[0.15em] ${item.isSale ? "text-[#9b2525]" : "text-black"}`}
                      >
                        {item.label}
                      </Link>
                      {item.megaMenu && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveMenu(
                              isExpanded
                                ? null
                                : item.label,
                            )
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={
                            isExpanded
                          }
                          className="flex h-10 w-10 items-center justify-center"
                        >
                          <ChevronDown
                            size={15}
                            className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>

                    {item.megaMenu &&
                      isExpanded && (
                        <div className="pb-5 pl-3">
                          {item.megaMenu.columns.map(
                            (column) => (
                              <div
                                key={
                                  column.heading
                                }
                              >
                                <h4 className="mb-3 text-[8px] font-bold uppercase tracking-[0.18em] text-black/40">
                                  {column.heading}
                                </h4>
                                <ul className="grid grid-cols-2 gap-x-5 gap-y-3">
                                  {column.links.map(
                                    (link) => (
                                      <li
                                        key={
                                          link.href
                                        }
                                      >
                                        <Link
                                          href={
                                            link.href
                                          }
                                          onClick={
                                            closeMobileMenu
                                          }
                                          className="block text-[11px] font-medium text-black/70 transition-colors hover:text-black"
                                        >
                                          {
                                            link.label
                                          }
                                        </Link>
                                      </li>
                                    ),
                                  )}
                                </ul>
                              </div>
                            ),
                          )}
                          <Link
                            href={
                              item.megaMenu
                                .featured.href
                            }
                            onClick={
                              closeMobileMenu
                            }
                            className="mt-5 flex items-center justify-between bg-[#f2f0eb] px-4 py-4 text-black"
                          >
                            <span>
                              <span className="block text-[8px] font-bold uppercase tracking-[0.17em] text-black/45">
                                {
                                  item.megaMenu
                                    .featured.tag
                                }
                              </span>
                              <span className="mt-1 block text-[14px] font-black uppercase tracking-[-0.03em]">
                                {
                                  item.megaMenu
                                    .featured
                                    .title
                                }
                              </span>
                            </span>
                            <ArrowUpRight
                              size={17}
                            />
                          </Link>
                        </div>
                      )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 border-t border-black/[0.08] pt-5">
              <Link
                href="/account"
                onClick={closeMobileMenu}
                className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.15em] text-black/60"
              >
                <UserRound size={15} /> My account{" "}
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
