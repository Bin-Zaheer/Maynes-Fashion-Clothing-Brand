"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { useInfiniteQuery } from "@tanstack/react-query";
import ProductPrice, {
  isDiscountedPrice,
} from "@/components/ProductPrice";

type Brand =
  | "ASICS"
  | "ESSENTIALS"
  | "NIKE"
  | "DIOR";

type ShopifyMoney = {
  amount: string;
  currencyCode: string;
};

type ShopifyImage = {
  url: string;
  altText: string | null;
  width?: number | null;
  height?: number | null;
};

type ShopifyListingProduct = {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  featuredImage: ShopifyImage | null;
  images: ShopifyImage[];
  priceRange: { minVariantPrice: ShopifyMoney };
  compareAtPriceRange: {
    minVariantPrice: ShopifyMoney;
  };
};

type ListingPage = {
  products: ShopifyListingProduct[];
  pageInfo: {
    hasNextPage: boolean;
    endCursor: string | null;
  };
};

type ListingResponse = Partial<ListingPage> & {
  error?: string;
};

type BestsellersProps = {
  initialPage?: ListingPage | null;
};

const PAGE_SIZE = 250;
const INITIAL_VISIBLE_COUNT = 24;
const REFRESH_INTERVAL = 30_000;

// Keep this query isolated from New Arrivals because this component requests a different page size.
const SHOPIFY_PRODUCTS_QUERY_KEY = [
  "shopify",
  "best-sellers",
  PAGE_SIZE,
] as const;

const brandTabs: Brand[] = [
  "ASICS",
  "ESSENTIALS",
  "NIKE",
  "DIOR",
];

async function fetchProductPage(
  after: string | null,
  signal: AbortSignal,
): Promise<ListingPage> {
  const params = new URLSearchParams({
    first: String(PAGE_SIZE),
  });
  if (after) params.set("after", after);

  const response = await fetch(
    `/api/shopify/products?${params.toString()}`,
    {
      method: "GET",
      cache: "no-store",
      signal,
    },
  );

  const payload = (await response
    .json()
    .catch(() => null)) as ListingResponse | null;

  if (!response.ok) {
    throw new Error(
      payload?.error ||
        "Shopify products could not be loaded.",
    );
  }

  if (
    !payload ||
    !Array.isArray(payload.products) ||
    !payload.pageInfo
  ) {
    throw new Error(
      "Shopify returned an invalid product listing response.",
    );
  }

  return {
    products: payload.products,
    pageInfo: {
      hasNextPage: Boolean(
        payload.pageInfo.hasNextPage,
      ),
      endCursor:
        payload.pageInfo.endCursor ?? null,
    },
  };
}

function normalise(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function containsPhrase(
  value: string,
  phrase: string,
) {
  return ` ${normalise(value)} `.includes(
    ` ${normalise(phrase)} `,
  );
}

function matchesBrand(
  value: string,
  brand: Brand,
) {
  const aliases: Record<Brand, string[]> = {
    ASICS: ["asics"],
    ESSENTIALS: [
      "fear of god essentials",
      "fear of god",
      "essentials",
    ],
    NIKE: ["nike"],
    DIOR: ["christian dior", "dior"],
  };

  return aliases[brand].some((alias) =>
    containsPhrase(value, alias),
  );
}

function getProductBrand(
  product: ShopifyListingProduct,
): Brand | null {
  const vendor = product.vendor || "";
  const fallback = `${product.tags.join(" ")} ${product.title}`;

  for (const brand of brandTabs) {
    if (matchesBrand(vendor, brand)) return brand;
  }

  for (const brand of brandTabs) {
    if (matchesBrand(fallback, brand))
      return brand;
  }

  return null;
}

function getProductImages(
  product: ShopifyListingProduct,
) {
  const images =
    product.images?.filter(
      (image) => image?.url,
    ) ?? [];
  const combined = product.featuredImage
    ? [product.featuredImage, ...images]
    : images;
  const seen = new Set<string>();

  return combined.filter((image) => {
    if (!image.url || seen.has(image.url))
      return false;
    seen.add(image.url);
    return true;
  });
}

function ProductCard({
  product,
  fallbackBrand,
  onQuickView,
}: {
  product: ShopifyListingProduct;
  fallbackBrand: Brand;
  onQuickView: (
    product: ShopifyListingProduct,
  ) => void;
}) {
  const images = getProductImages(product);
  const primaryImage = images[0] ?? null;
  const secondaryImage = images[1] ?? null;
  const onSale = isDiscountedPrice(
    product.priceRange.minVariantPrice,
    product.compareAtPriceRange.minVariantPrice,
  );
  const productHref = `/products/${product.handle}`;

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-black/[0.07] bg-[#f5f4f1]">
        <Link
          href={productHref}
          className="absolute inset-0 block"
          aria-label={`View ${product.title}`}
        >
          {primaryImage ? (
            <img
              src={primaryImage.url}
              alt={
                primaryImage.altText ||
                product.title
              }
              loading="lazy"
              decoding="async"
              draggable={false}
              className={`absolute inset-0 h-full w-full object-cover mix-blend-multiply transition-all duration-500 ease-out ${
                secondaryImage
                  ? "group-hover:scale-[1.025] group-hover:opacity-0"
                  : "group-hover:scale-[1.035]"
              }`}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center px-3 text-center text-[8px] font-medium uppercase tracking-[0.12em] text-neutral-400">
              Image unavailable
            </div>
          )}

          {secondaryImage && (
            <img
              src={secondaryImage.url}
              alt={
                secondaryImage.altText ||
                `${product.title} alternate view`
              }
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full scale-[1.025] object-cover mix-blend-multiply opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          )}
        </Link>

        {onSale && (
          <span className="pointer-events-none absolute left-0 top-0 z-10 bg-black px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.12em] text-white sm:px-2.5 sm:py-1.5 sm:text-[8px]">
            Sale
          </span>
        )}

        {!product.availableForSale && (
          <span className="pointer-events-none absolute right-0 top-0 z-10 bg-[#f0efef] px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.1em] text-black sm:px-2.5 sm:py-1.5 sm:text-[8px]">
            Sold out
          </span>
        )}

        {/* Keep product images clean on touch screens; show Quick View on desktop hover. */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.title}`}
          className="absolute bottom-0 left-0 z-20 hidden w-full translate-y-full items-center justify-between border-t border-neutral-200 bg-white/95 px-3 py-2.5 text-left text-black opacity-0 backdrop-blur-sm transition-all duration-300 sm:flex sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
        >
          <span className="text-[9px] font-semibold uppercase tracking-[0.14em]">
            Quick view
          </span>
          <span
            aria-hidden="true"
            className="text-base leading-none"
          >
            ＋
          </span>
        </button>
      </div>

      <div className="flex flex-col pt-2 sm:pt-3">
        <p className="mb-0.5 truncate text-[8px] font-medium uppercase tracking-[0.05em] text-neutral-500 sm:mb-1 sm:text-[10px]">
          {product.vendor || fallbackBrand}
        </p>

        <Link
          href={productHref}
          className="line-clamp-2 min-h-[29px] text-[10px] font-medium leading-[1.45] text-neutral-900 transition-colors hover:text-neutral-500 sm:min-h-[35px] sm:text-xs sm:leading-[1.5]"
        >
          {product.title}
        </Link>

        <ProductPrice
          price={
            product.priceRange.minVariantPrice
          }
          compareAtPrice={
            product.compareAtPriceRange
              .minVariantPrice
          }
          showFrom
          className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 sm:mt-2 sm:gap-x-2"
          prefixClassName="text-[10px] text-neutral-500 sm:text-xs"
          compareAtClassName="text-[10px] text-neutral-400 line-through sm:text-[13px]"
          priceClassName="text-[11px] font-semibold text-neutral-900 sm:text-[14px]"
          salePriceClassName="text-[11px] font-semibold text-red-700 sm:text-[14px]"
        />
      </div>
    </article>
  );
}

function ProductSkeleton() {
  return (
    <div className="min-w-0 animate-pulse">
      <div className="aspect-[3/4] w-full bg-[#f4f3f0]" />
      <div className="mt-3 h-2 w-1/3 bg-neutral-200" />
      <div className="mt-2 h-3 w-4/5 bg-neutral-200" />
      <div className="mt-2 h-3 w-1/2 bg-neutral-200" />
    </div>
  );
}

function BestsellersContent({
  initialPage = null,
}: BestsellersProps) {
  const [selectedBrand, setSelectedBrand] =
    useState<Brand>("ASICS");
  const [quickviewProduct, setQuickviewProduct] =
    useState<ShopifyListingProduct | null>(null);
  const [visibleCount, setVisibleCount] =
    useState(INITIAL_VISIBLE_COUNT);

  const productsQuery = useInfiniteQuery({
    initialData: initialPage
      ? {
          pages: [initialPage],
          pageParams: [null],
        }
      : undefined,
    queryKey: SHOPIFY_PRODUCTS_QUERY_KEY,
    queryFn: ({ pageParam, signal }) =>
      fetchProductPage(pageParam, signal),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) =>
      lastPage.pageInfo.hasNextPage
        ? (lastPage.pageInfo.endCursor ??
          undefined)
        : undefined,
    staleTime: REFRESH_INTERVAL,
    gcTime: 24 * 60 * 60 * 1000,
    refetchInterval: REFRESH_INTERVAL,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: "always",
    refetchOnReconnect: "always",
    retry: 1,
  });

  const products = useMemo(() => {
    const seen = new Set<string>();
    const loaded =
      productsQuery.data?.pages.flatMap(
        (page) => page.products,
      ) ?? [];

    return loaded.filter((product) => {
      if (seen.has(product.id)) return false;
      seen.add(product.id);
      return true;
    });
  }, [productsQuery.data]);

  const brandProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          getProductBrand(product) ===
          selectedBrand,
      ),
    [products, selectedBrand],
  );

  const visibleProducts = brandProducts.slice(
    0,
    visibleCount,
  );
  const canLoadMore =
    visibleCount < brandProducts.length ||
    productsQuery.hasNextPage;

  useEffect(() => {
    if (!quickviewProduct) return;

    const previousOverflow =
      document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape")
        setQuickviewProduct(null);
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [quickviewProduct]);

  const handleBrandChange = (brand: Brand) => {
    setSelectedBrand(brand);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const loadMore = async () => {
    if (visibleCount < brandProducts.length) {
      setVisibleCount(
        (current) =>
          current + INITIAL_VISIBLE_COUNT,
      );
      return;
    }

    if (
      !productsQuery.hasNextPage ||
      productsQuery.isFetchingNextPage
    )
      return;

    const result =
      await productsQuery.fetchNextPage();
    if (!result.isError) {
      setVisibleCount(
        (current) =>
          current + INITIAL_VISIBLE_COUNT,
      );
    }
  };

  const isInitialLoading =
    productsQuery.isPending;
  const errorMessage =
    productsQuery.error?.message ?? null;
  const isBackgroundSyncing =
    productsQuery.isFetching &&
    !productsQuery.isPending &&
    !productsQuery.isFetchingNextPage;

  const quickviewImage = quickviewProduct
    ? (getProductImages(quickviewProduct)[0] ??
      null)
    : null;
  const quickviewOnSale = quickviewProduct
    ? isDiscountedPrice(
        quickviewProduct.priceRange
          .minVariantPrice,
        quickviewProduct.compareAtPriceRange
          .minVariantPrice,
      )
    : false;

  return (
    <section className="w-full bg-white py-9 text-neutral-950 sm:py-12 lg:py-5">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        {/* SECTION HEADER */}
        <div className="mb-5 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-4 sm:mb-7 sm:flex-row sm:items-end sm:pb-5">
          <div>
            <p className="mb-1.5 text-[8px] font-semibold uppercase tracking-[0.22em] text-neutral-400 sm:mb-2 sm:text-[9px] sm:tracking-[0.25em]">
              MAYNES FASHION / MOST WANTED
            </p>
            <h2 className="text-[20px] font-semibold uppercase tracking-[-0.7px] sm:text-[26px]">
              Best Sellers
              <span className="ml-1 text-neutral-400">
                .
              </span>
            </h2>
            <p className="mt-1.5 text-[10px] text-neutral-500 sm:mt-2 sm:text-xs">
              Explore the brands everyone has
              their eye on.
            </p>
          </div>

          {/* BRAND FILTERS */}
          <div
            className="flex max-w-full items-center gap-4 overflow-x-auto pb-1 sm:gap-7"
            aria-label="Filter best sellers by brand"
          >
            {brandTabs.map((brand) => {
              const active =
                selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() =>
                    handleBrandChange(brand)
                  }
                  aria-pressed={active}
                  className={`shrink-0 border-b pb-1.5 text-[9px] uppercase tracking-[0.12em] transition-colors sm:text-[10px] sm:tracking-[0.13em] ${
                    active
                      ? "border-black font-bold text-black"
                      : "border-transparent font-medium text-neutral-400 hover:border-neutral-400 hover:text-black"
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-3 flex min-h-[14px] items-center justify-between gap-3 sm:mb-5">
          <span
            className="text-[8px] uppercase tracking-[0.12em] text-neutral-400 sm:text-[9px] sm:tracking-[0.14em]"
            aria-live="polite"
          >
            {isBackgroundSyncing
              ? "Syncing with Shopify…"
              : `${selectedBrand} / Live Shopify products`}
          </span>
        </div>

        {/* LOADING */}
        {isInitialLoading ? (
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9 lg:overflow-visible lg:px-0 lg:pb-0 xl:grid-cols-6">
            {Array.from({ length: 12 }).map(
              (_, index) => (
                <div
                  key={index}
                  className="w-[clamp(132px,42vw,170px)] shrink-0 snap-start lg:w-auto lg:min-w-0"
                >
                  <ProductSkeleton />
                </div>
              ),
            )}
          </div>
        ) : productsQuery.isError &&
          products.length === 0 ? (
          <div className="border border-neutral-200 px-5 py-12 text-center sm:py-14">
            <p className="text-sm font-semibold">
              Products could not be loaded.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-6 text-neutral-500">
              {errorMessage ||
                "Please try again shortly."}
            </p>
            <button
              type="button"
              onClick={() =>
                void productsQuery.refetch()
              }
              className="mt-5 border border-black px-6 py-3 text-[9px] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-white"
            >
              Try again
            </button>
          </div>
        ) : visibleProducts.length > 0 ? (
          <div
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto overscroll-x-contain pl-4 pr-4 pb-3 [scroll-padding-left:20px] [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9 lg:overflow-visible lg:px-0 lg:pb-0 xl:grid-cols-6 "
            aria-label={`${selectedBrand} best-selling products`}
          >
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="w-[clamp(132px,42vw,170px)] shrink-0 snap-start lg:w-auto lg:min-w-0"
              >
                <ProductCard
                  product={product}
                  fallbackBrand={selectedBrand}
                  onQuickView={
                    setQuickviewProduct
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[190px] flex-col items-center justify-center border border-neutral-200 px-5 text-center sm:min-h-[220px]">
            <p className="text-xs font-semibold uppercase tracking-wider sm:text-sm">
              No {selectedBrand} products found
            </p>
            <p className="mt-2 max-w-md text-[10px] leading-6 text-neutral-500 sm:text-xs">
              No products matched this brand in
              the Shopify products currently
              loaded. Check the product Vendor
              field in Shopify, or load more
              products below.
            </p>
          </div>
        )}

        {productsQuery.isError &&
          products.length > 0 && (
            <p
              role="alert"
              className="mt-4 text-center text-[10px] text-neutral-500 sm:mt-5 sm:text-xs"
            >
              Shopify could not refresh the
              products. Your saved products are
              still shown. {errorMessage}
            </p>
          )}

        {/* LOAD MORE: retain incremental Shopify pagination */}
        {canLoadMore && !isInitialLoading && (
          <div className="mt-7 flex justify-center sm:mt-10">
            <button
              type="button"
              onClick={() => void loadMore()}
              disabled={
                productsQuery.isFetchingNextPage
              }
              className="inline-flex min-w-[155px] items-center justify-center border border-neutral-300 px-6 py-3 text-[9px] font-semibold uppercase tracking-[0.15em] transition-colors hover:border-black hover:bg-black hover:text-white disabled:cursor-wait disabled:opacity-50 sm:min-w-[180px] sm:px-8 sm:py-3.5 sm:text-[10px]"
            >
              {productsQuery.isFetchingNextPage
                ? "Loading..."
                : "Load more"}
            </button>
          </div>
        )}

        {/* FULL-WIDTH MOBILE CTA; standard button on larger screens */}
        <div className="mt-5 sm:mt-8 ">
          <Link
            href="/collections/best-sellers"
            className="flex min-h-[44px] w-full items-center justify-center bg-black px-5 py-3 text-[9px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-neutral-800 sm:mx-auto sm:min-h-[46px] sm:w-fit sm:min-w-[210px] sm:px-8 sm:text-[10px]"
          >
            View all best sellers
          </Link>
        </div>
      </div>

      {/* QUICK VIEW MODAL */}
      {quickviewProduct && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-[3px] sm:p-6"
          onMouseDown={(
            event: MouseEvent<HTMLDivElement>,
          ) => {
            if (
              event.target === event.currentTarget
            )
              setQuickviewProduct(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${quickviewProduct.title}`}
            className="relative grid max-h-[90vh] w-full max-w-[850px] grid-cols-1 overflow-y-auto bg-white text-black shadow-2xl sm:grid-cols-2"
          >
            <button
              type="button"
              onClick={() =>
                setQuickviewProduct(null)
              }
              aria-label="Close quick view"
              className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center bg-white text-sm text-black shadow-sm transition-colors hover:bg-black hover:text-white"
            >
              ×
            </button>

            <div className="relative min-h-[250px] overflow-hidden bg-[#f6f5f2] sm:min-h-[530px]">
              {quickviewImage ? (
                <img
                  src={quickviewImage.url}
                  alt={
                    quickviewImage.altText ||
                    quickviewProduct.title
                  }
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain mix-blend-multiply"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-wider text-neutral-400">
                  Image unavailable
                </div>
              )}

              {quickviewOnSale && (
                <span className="absolute left-0 top-0 bg-black px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-white">
                  Sale
                </span>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-neutral-400">
                {quickviewProduct.vendor ||
                  selectedBrand}
              </p>
              <h3 className="text-[18px] font-semibold leading-[1.4] tracking-tight sm:text-[19px]">
                {quickviewProduct.title}
              </h3>

              <ProductPrice
                price={
                  quickviewProduct.priceRange
                    .minVariantPrice
                }
                compareAtPrice={
                  quickviewProduct
                    .compareAtPriceRange
                    .minVariantPrice
                }
                showFrom
                className="mt-4 flex flex-wrap items-center gap-2.5"
                prefixClassName="text-xs text-neutral-500"
                compareAtClassName="text-sm text-neutral-400 line-through"
                priceClassName="text-base font-semibold text-neutral-950"
                salePriceClassName="text-base font-semibold text-red-700"
              />

              <div className="my-6 h-px w-full bg-neutral-200 sm:my-7" />
              <p className="text-[10px] leading-6 text-neutral-500">
                Product sizes and available
                options are shown on the full
                product page. Stock availability
                is updated from Shopify.
              </p>

              {!quickviewProduct.availableForSale && (
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  Currently unavailable
                </p>
              )}

              <Link
                href={`/products/${quickviewProduct.handle}`}
                onClick={() =>
                  setQuickviewProduct(null)
                }
                className="mt-7 flex w-full items-center justify-center gap-3 bg-black px-5 py-4 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition-colors hover:bg-neutral-800 sm:mt-8"
              >
                View product <span>→</span>
              </Link>
              <p className="mt-4 text-center text-[9px] leading-5 text-neutral-400">
                View the full product details and
                select your options.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function BestsellersFallback() {
  return (
    <section className="w-full bg-white py-9 text-neutral-950 sm:py-12">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        <div className="mb-5 border-b border-neutral-200 pb-4 sm:mb-7 sm:pb-5">
          <div className="h-2 w-36 animate-pulse bg-neutral-200" />
          <div className="mt-3 h-6 w-44 animate-pulse bg-neutral-200" />
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9 lg:overflow-visible lg:px-0 lg:pb-0 xl:grid-cols-6">
          {Array.from({ length: 12 }).map(
            (_, index) => (
              <div
                key={index}
                className="w-[clamp(132px,42vw,170px)] shrink-0 snap-start lg:w-auto lg:min-w-0"
              >
                <ProductSkeleton />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export default function Bestsellers(
  props: BestsellersProps,
) {
  return (
    <Suspense fallback={<BestsellersFallback />}>
      <BestsellersContent {...props} />
    </Suspense>
  );
}
