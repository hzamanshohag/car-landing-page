"use client";
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F1B23] text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 lg:py-16">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand + blurb */}
          <div>
            <div className="flex items-center gap-3">
              {/* Logo (replace with your image if you have one) */}
              <div className="inline-flex h-8 w-8 items-center justify-center rounded bg-white/10">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-white/90">
                  <path
                    fill="currentColor"
                    d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm1 17.93V20h-2v-.07A8.009 8.009 0 0 1 4.07 13H4v-2h.07A8.009 8.009 0 0 1 11 4.07V4h2v.07A8.009 8.009 0 0 1 19.93 11H20v2h-.07A8.009 8.009 0 0 1 13 19.93Z"
                  />
                </svg>
              </div>
              <span className="text-xl font-semibold tracking-wide text-white">
                GETRA{" "}
                <span className="text-white/70 text-sm align-top">s.a.</span>
              </span>
            </div>

            <p className="mt-4 leading-7 text-neutral-300/90">
              We engineer with integrity at every step guided by ethics, driven
              by excellence, and committed to delivering purposeful structures
              that stand the test of time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold">Quick Links</h4>
            <ul className="mt-4 space-y-3">
              {[
                "Home",
                "About Us",
                "Our Expertise",
                "Certifications",
                "Careers",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Policy */}
          <div>
            <h4 className="text-white font-semibold">Legal & Policy</h4>
            <ul className="mt-4 space-y-3">
              {[
                "Privacy Policy",
                "Terms & Conditions",
                "Cookie Policy",
                "Accessibility Statement",
                "Contact Us",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold">Contact</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-3">
                <IconMapPin />
                <span>
                  Quartier Industriel, 5 Nyabisindu Avenue, Bujumbura, Burundi
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <IconPhone />
                <a
                  href="tel:+25722226550"
                  className="hover:text-white transition-colors"
                >
                  +257 22 22 65 50
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <IconMail />
                <a
                  href="mailto:info@getra.bi.com"
                  className="hover:text-white transition-colors"
                >
                  info@getra.bi.com
                </a>
              </li>
            </ul>

            {/* ISO badges */}
            <div className="mt-6 flex items-center gap-6">
              <IsoBadge label="14001 : 2015" />
              <IsoBadge label="9001 : 2015" />
            </div>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              <SocialButton label="Instagram">
                <IconInstagram />
              </SocialButton>
              <SocialButton label="LinkedIn">
                <IconLinkedIn />
              </SocialButton>
              <SocialButton label="Facebook">
                <IconFacebook />
              </SocialButton>
              <SocialButton label="X">
                <IconX />
              </SocialButton>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-white/10" />

        {/* Bottom bar */}
        <div className="py-5 text-sm text-neutral-400">
          © {new Date().getFullYear()} Getra.bi. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

/* ---------- Small inline icon components (no extra deps) ---------- */

const IconMapPin = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5 flex-none text-white/80"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 21s-6-4.35-6-10a6 6 0 1 1 12 0c0 5.65-6 10-6 10Z" />
    <circle cx="12" cy="11" r="2.5" />
  </svg>
);

const IconPhone = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5 flex-none text-white/80"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M22 16.92V21a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.18 2 2 0 0 1 4 2h4.09a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.6a2 2 0 0 1-.45 2.11L9.1 9.9a16 16 0 0 0 6 6l1.47-1.17a2 2 0 0 1 2.11-.45c.83.3 1.7.51 2.6.63A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const IconMail = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5 flex-none text-white/80"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
    <path d="m22 6-10 7L2 6" />
  </svg>
);

const IsoBadge: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-2 text-neutral-200">
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-white/80">
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <text
        x="12"
        y="14"
        textAnchor="middle"
        fontSize="8"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui"
      >
        ISO
      </text>
    </svg>
    <span className="text-sm">{label}</span>
  </div>
);

/* Socials */
const SocialButton: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <a
    href="#"
    aria-label={label}
    className="inline-flex h-8 w-8 items-center justify-center rounded bg-white/10 text-white hover:bg-white/20 transition"
  >
    {children}
  </a>
);

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11 1.8a1.2 1.2 0 1 1-1.2 1.2A1.2 1.2 0 0 1 18 3.8ZM12 7a5 5 0 1 1-5 5 5 5 0 0 1 5-5Zm0 2a3 3 0 1 0 3 3 3 3 0 0 0-3-3Z" />
  </svg>
);

const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
    <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM0 8h5v16H0zM8 8h4.8v2.2h.07C13.6 8.9 15.5 8 17.9 8c5.02 0 5.95 3.3 5.95 7.6V24h-5V16.7c0-1.75-.03-4-2.44-4-2.44 0-2.82 1.9-2.82 3.86V24H8z" />
  </svg>
);

const IconFacebook = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
    <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.7V12h2.7V9.8c0-2.7 1.6-4.2 4-4.2 1.2 0 2.5.2 2.5.2v2.7h-1.4c-1.4 0-1.8.9-1.8 1.8V12h3l-.5 2.9h-2.5v7A10 10 0 0 0 22 12Z" />
  </svg>
);

const IconX = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
    <path d="M18.9 2H22l-7.7 8.8L23 22h-6.4l-5-6.6L5.8 22H2.7l8.2-9.4L1.5 2h6.5l4.5 6 6.4-6Z" />
  </svg>
);
