"use client";
import React, { useEffect, useState } from "react";

// Simple inline icons (no extra deps)
const IconCart = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M6 6h15l-1.5 9h-12z" />
    <path d="M6 6l-1-3H2" />
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
  </svg>
);
const IconUser = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="7" r="4" />
    <path d="M6 21v-2a6 6 0 0 1 12 0v2" />
  </svg>
);
const IconMenu = ({ open }: { open: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    {open ? (
      <>
        <path d="M6 6l12 12" />
        <path d="M18 6l-12 12" />
      </>
    ) : (
      <>
        <path d="M3 6h18" />
        <path d="M3 12h18" />
        <path d="M3 18h18" />
      </>
    )}
  </svg>
);

const Navbar: React.FC = () => {
  const [open, setOpen] = React.useState(false);
    const [isClient, setIsClient] = useState(false);

  // lock body scroll when mobile menu open
  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : prev || "";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    setIsClient(true); // Ensure this only runs client-side
  }, []);

  if (!isClient) {
    return null; // You can render a loading state or nothing on the server side
  }

  return (
    <header className="sticky top-0 z-50 bg-white/60 backdrop-blur">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 py-2">
        <nav
          className="
            relative flex items-center justify-between
            rounded-[999px] bg-[#F1F8FF] shadow-[0_6px_0_rgba(0,0,0,0.12)]
            ring-1 ring-black/5 px-3 sm:px-5 h-14 sm:h-16
          "
        >
          {/* Left: Logo */}
          <a href="#" className="flex items-center gap-2 pl-2 sm:pl-3">
            <span className="text-2xl sm:text-3xl font-semibold tracking-wide text-black">
              LOGO
            </span>
          </a>

          {/* Center: Links (desktop) */}
          <ul className="hidden md:flex items-center gap-10 text-neutral-600 font-medium">
            {["HOME", "SHOP", "ABOUT", "BLOG"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-neutral-900 transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Icons + CTA (desktop) */}
          <div className="hidden md:flex items-center gap-4 pr-2 sm:pr-3">
            <a href="#" className="text-neutral-600 hover:text-neutral-900">
              <IconCart />
            </a>
            <a href="#" className="text-neutral-600 hover:text-neutral-900">
              <IconUser />
            </a>
            <a
              href="#"
              className="ml-1 inline-flex items-center rounded-full bg-blue-600 px-4 h-10 text-white font-semibold shadow hover:bg-blue-700 active:scale-[.98] transition"
            >
              Book Now
            </a>
          </div>

          {/* Mobile: menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full hover:bg-black/5"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <IconMenu open={open} />
          </button>

          {/* Mobile sheet */}
          {open && (
            <div
              className="
              absolute left-0 right-0 top-[calc(100%+8px)]
              md:hidden rounded-2xl bg-[#F1F8FF] ring-1 ring-black/10 shadow-xl
              px-4 py-4
            "
            >
              <ul className="flex flex-col gap-2 text-neutral-700 font-medium">
                {["HOME", "SHOP", "ABOUT", "BLOG"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="block rounded-lg px-3 py-2 hover:bg-white"
                      onClick={() => setOpen(false)}
                    >
                      {item}
                    </a>
                  </li>
                ))}
                <div className="mt-2 flex items-center gap-3 px-1">
                  <a
                    href="#"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white hover:bg-white/90"
                  >
                    <IconCart />
                  </a>
                  <a
                    href="#"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white hover:bg-white/90"
                  >
                    <IconUser />
                  </a>
                  <a
                    href="#"
                    className="ml-auto inline-flex items-center rounded-full bg-blue-600 px-4 h-10 text-white font-semibold shadow hover:bg-blue-700 active:scale-[.98] transition"
                    onClick={() => setOpen(false)}
                  >
                    Book Now
                  </a>
                </div>
              </ul>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
