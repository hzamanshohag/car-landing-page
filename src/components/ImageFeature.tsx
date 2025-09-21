"use client";
import Image from "next/image";
import React from "react";

type ImageFeatureProps = {
  title?: string;
  caption: string;
  imageUrl?: string;
  reverse?: boolean; // put the bubble on the left on desktop
  ctaLabel?: string;
  onCta?: () => void;
};

const ImageFeature: React.FC<ImageFeatureProps> = ({
  title,
  caption,
  imageUrl = "https://images.pexels.com/photos/3802512/pexels-photo-3802512.jpeg",
  reverse = false,
  ctaLabel,
  onCta,
}) => {
  return (
    <section className="w-full py-12 sm:py-16 bg-gradient-to-b from-white to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {title && (
          <h2 className="text-center text-2xl sm:text-3xl font-bold tracking-tight mb-8">
            {title}
          </h2>
        )}

        <div className="relative group">
          {/* Image */}
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] shadow-lg ring-1 ring-black/5">
            <div className="aspect-[16/8] sm:aspect-[16/7] lg:aspect-[16/6]">
              <Image
                src={imageUrl}
                alt="Workshop"
                className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.05] group-hover:brightness-105"
                loading="lazy"
                width={1600}
                height={800}
              />
            </div>
          </div>

          {/* Caption */}
          <div
            className={[
              "mt-4 md:mt-0",
              "md:absolute md:bottom-4",
              reverse ? "md:left-4" : "md:right-4",
              "md:max-w-[44%]",
              "md:z-20",
              "transition transform group-hover:-translate-y-1 group-hover:shadow-md",
            ].join(" ")}
          >
            {/* Background underlay */}
            <div
              aria-hidden
              className={[
                "hidden md:block",
                "absolute inset-0",
                "rounded-[22px]",
                "bg-white",
                "shadow-[0_8px_0_0_rgba(0,0,0,0.25)]",
                "ring-1 ring-neutral-300",
                "-z-10",
                "transition group-hover:shadow-lg group-hover:ring-blue-200",
              ].join(" ")}
            />

            {/* Bubble content */}
            <div className="rounded-[22px] bg-transparent px-4 py-4 sm:px-5 sm:py-5 text-neutral-700 leading-relaxed">
              {caption}
              {ctaLabel && (
                <div className="mt-4">
                  <button
                    onClick={onCta}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 h-10 text-white font-semibold shadow hover:bg-blue-700 active:scale-[.98] transition"
                  >
                    {ctaLabel}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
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
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageFeature;
