"use client";
import Image from "next/image";
import React from "react";

type Product = {
  id: string;
  title: string;
  subtitle: string;
  img: string;
  priceFrom: number;
  priceTo: number;
  rating?: number; // 0..5
};

const PRODUCTS: Product[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `rim-${i}`,
  title: "15.00$ – 20.00$",
  subtitle: "Car Rims",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc_snnJgz77OQhEkBOP-GExlNQlcAyDw9ECw&s",
  priceFrom: 15,
  priceTo: 20,
  rating: 5,
}));

const ShopSection: React.FC = () => {
  return (
    <section className="w-full bg-gradient-to-b from-white to-neutral-50 py-10 sm:py-14">
      {/* Title */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-center text-[28px] sm:text-4xl font-semibold tracking-tight">
          <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
            Shop From Us
          </span>
        </h2>

        {/* Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="group rounded-2xl bg-white ring-1 ring-neutral-200/70 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.subtitle}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                  loading="lazy"
                  width={400}
                  height={400}
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 text-white text-[11px] px-2 py-1">
                  New
                </span>
              </div>

              {/* Body */}
              <div className="p-4">
                <div className="text-neutral-900 font-semibold text-sm sm:text-base">
                  {p.priceFrom.toFixed(2)}$ – {p.priceTo.toFixed(2)}$
                </div>
                <div className="text-neutral-500 text-xs sm:text-sm mt-1">
                  {p.subtitle}
                </div>

                {/* Rating */}
                {typeof p.rating === "number" && (
                  <div className="mt-2 flex items-center gap-1 text-blue-600">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        viewBox="0 0 20 20"
                        className={`h-4 w-4 ${
                          i < (p.rating ?? 0) ? "fill-current" : "fill-blue-100"
                        }`}
                      >
                        <path d="M10 15.27 15.18 18l-1.64-5.27L18 8.99h-5.45L10 3.5 7.45 8.99H2l4.46 3.74L4.82 18 10 15.27z" />
                      </svg>
                    ))}
                  </div>
                )}

                {/* CTA */}
                <button
                  className="mt-4 w-full h-10 rounded-xl bg-blue-600 text-white text-sm font-medium shadow hover:bg-blue-700 active:scale-[.98] transition"
                  onClick={() => alert(`Buying: ${p.subtitle}`)}
                >
                  Buy Now
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Centered “Shop More” */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 sm:px-8 h-11 text-white font-semibold shadow hover:bg-blue-700 active:scale-[.98] transition"
            onClick={() => alert("Shop more clicked")}
          >
            Shop More
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="opacity-90"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
