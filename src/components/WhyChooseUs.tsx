"use client";
import React from "react";
import { Wrench, DollarSign, ShieldCheck, PackageSearch } from "lucide-react";
import ImageFeature from "./ImageFeature";
import Image from "next/image";

const FEATURES = [
  {
    icon: <Wrench className="h-6 w-6" />,
    title: "Certified Mechanics",
    desc: "Years of hands-on experience with all major brands.",
  },
  {
    icon: <DollarSign className="h-6 w-6" />,
    title: "Transparent Pricing",
    desc: "No surprises—clear costs & easy scheduling.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Genuine Parts",
    desc: "OEM-approved parts with full warranty coverage.",
  },
  {
    icon: <PackageSearch className="h-6 w-6" />,
    title: "Live Tracking",
    desc: "Track your service status in real-time.",
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="w-full bg-gradient-to-b from-white to-neutral-50 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <h2 className="text-center text-3xl sm:text-4xl font-bold tracking-tight">
          Why <span className="text-blue-600">Choose Us</span>
        </h2>

        {/* Features grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="group flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-sm ring-1 ring-neutral-200 transition transform hover:scale-[1.03] hover:shadow-lg hover:ring-blue-200"
            >
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-50 text-blue-600 mb-4 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                {f.icon}
              </div>
              <h3 className="font-semibold text-base sm:text-lg">{f.title}</h3>
              <p className="text-sm text-neutral-600 mt-2">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Text block */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
              One-Stop Destination for{" "}
              <span className="text-blue-600">Expert Car Repairs</span> and{" "}
              <span className="text-blue-600">Genuine Parts</span>
            </h3>
            <p className="mt-4 text-neutral-600 text-base leading-relaxed">
              Since 2020, our mission has been simple: make car repair and
              maintenance easier, faster, and more reliable for every driver.
            </p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 h-11 text-white font-medium shadow hover:bg-blue-700 active:scale-[.98] transition">
              Learn More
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

          {/* Image block */}
          <div className="relative">
            <Image
              src="https://hips.hearstapps.com/hmg-prod/images/vol-27-pcoty-2025-group-1-677dbc61d16c0.jpg"
              alt="Car service workshop"
              className="rounded-2xl shadow-lg w-full object-cover transition transform hover:scale-[1.02]"
              width={800}
              height={600}
            />
            <span className="absolute bottom-4 left-4 bg-white/90 text-sm text-neutral-700 px-3 py-1.5 rounded-lg shadow">
              Trusted by 5,000+ car owners
            </span>
          </div>
        </div>

        <ImageFeature
          caption="We bring together professional car repair services and a full range of genuine vehicle parts to give you everything your car needs in one place. From quick bookings and real-time repair tracking to a trusted parts store, we make vehicle care simple, transparent, and reliable."
          imageUrl="https://images.pexels.com/photos/3802512/pexels-photo-3802512.jpeg"
        />
      </div>
    </section>
  );
};

export default WhyChooseUs;
