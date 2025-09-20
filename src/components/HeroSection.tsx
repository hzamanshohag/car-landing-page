"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// Car images for the right-side hero slider
const CAR_IMAGES = [
  "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
  "https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg",
  "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg",
];

const HeroSection: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const reduceMotion = useReducedMotion();

  // slider state for right-side images
  const images = CAR_IMAGES;
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [images.length]);

  return (
    <div className="w-full bg-white min-h-[460px] p-6 lg:p-10 rounded-2xl">
      <header className="flex flex-col lg:flex-row items-center gap-10 lg:gap-8">
        {/* Left: Copy */}
        <div className="max-w-xl lg:flex-1">
          <h1 className="text-[40px] lg:text-[60px] leading-[45px] lg:leading-[65px] text-center lg:text-left font-semibold">
            Your <span className="text-blue-600">Car</span> Our{" "}
            <span className="text-blue-600">Care</span>
          </h1>
          <p className="text-[16px] mt-3 text-center lg:text-left opacity-80">
            Fast, reliable car repair scheduling and a full range of quality
            vehicle parts—just a click away.
          </p>

          <div className="flex items-center flex-wrap lg:justify-start justify-center gap-4 mt-6">
            <button
              onClick={() => setIsOpen(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-xl shadow-sm active:scale-[.98] transition-transform min-w-fit"
            >
              <span className="text-[1.05rem] font-medium">Book Now</span>
            </button>
          </div>
        </div>

        {/* Right: Image */}
        <div className="lg:flex-1 w-full flex items-center justify-center">
          <div className="relative w-full max-w-[560px] aspect-[16/10] overflow-hidden rounded-2xl shadow-md">
            {/* soft background wash */}
            <div className="absolute -inset-4 bg-gradient-to-br from-neutral-100 via-white to-neutral-100" />

            {/* images crossfade */}
            {images.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt={`hero-car-${i + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
                initial={false}
                animate={
                  reduceMotion
                    ? { opacity: i === idx ? 1 : 0 }
                    : {
                        opacity: i === idx ? 1 : 0,
                        scale: i === idx ? 1 : 1.02,
                      }
                }
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ willChange: "opacity, transform" }}
              />
            ))}

            {/* dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 rounded-full ${
                    i === idx ? "bg-white/90" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
            >
              ✕
            </button>
            <h2 className="text-2xl font-semibold mb-4">
              Book Your Car Service
            </h2>
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border rounded-md px-3 py-2"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border rounded-md px-3 py-2"
              />
              <input
                type="text"
                placeholder="Car Model"
                className="border rounded-md px-3 py-2"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;
