"use client";
import React from "react";

const CAR_BRANDS = [
  {
    name: "Toyota",
    logo: "https://w7.pngwing.com/pngs/995/480/png-transparent-bmw-car-logo-bmw-logo-trademark-logo-car-thumbnail.png",
  },
  {
    name: "BMW",
    logo: "https://w7.pngwing.com/pngs/7/356/png-transparent-fiat-logo-fiat-car-logo-brand-emblem-trademark-candle-thumbnail.png",
  },
  {
    name: "Audi",
    logo: "https://w7.pngwing.com/pngs/377/602/png-transparent-nissan-logo-car-logos-thumbnail.png",
  },
  {
    name: "Maserati",
    logo: "https://w7.pngwing.com/pngs/21/898/png-transparent-toyota-black-logo-car-logos-thumbnail.png",
  },
  {
    name: "Nissan",
    logo: "https://w7.pngwing.com/pngs/121/586/png-transparent-suzuki-jimny-car-logo-suzuki-cdr-angle-text-thumbnail.png",
  },
  {
    name: "BYD",
    logo: "https://w7.pngwing.com/pngs/259/599/png-transparent-lamborghini-logo-lamborghini-sports-car-audi-logo-lamborghini-emblem-car-gold-thumbnail.png",
  },
  {
    name: "Mitsubishi Electric",
    logo: "https://w7.pngwing.com/pngs/763/564/png-transparent-bajaj-logo-bajaj-auto-chakan-car-logo-motorcycle-logo-blue-angle-company-thumbnail.png",
  },
];

const STEPS = [
  {
    number: 1,
    title: "Enter Car Model",
    desc: "Enter your vehicle model and details",
  },
  {
    number: 2,
    title: "Select Service",
    desc: "You can choose or tell us the problem",
  },
  {
    number: 3,
    title: "Availability",
    desc: "Select an hour within our available time",
  },
  {
    number: 4,
    title: "Confirmation",
    desc: "Confirm your booking and get ready",
  },
];

const BookServiceSteps: React.FC = () => {
  return (
    <section className="w-full py-10 lg:py-14 bg-gradient-to-b from-white to-neutral-50">
      {/* Car Logos */}
      <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 mb-10">
        {CAR_BRANDS.map((brand) => (
          <img
            key={brand.name}
            src={brand.logo}
            alt={brand.name}
            className="max-h-8 sm:max-h-12 lg:max-h-16 max-w-[100px] object-contain"
          />
        ))}
      </div>

      {/* Title */}
      <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl font-semibold text-blue-600 mb-8">
        Book Service
      </h2>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
        {STEPS.map((step) => (
          <div
            key={step.number}
            className="bg-white shadow-sm rounded-xl p-6 text-center border border-neutral-100 transition transform hover:scale-[1.03] hover:shadow-lg hover:bg-blue-50"
          >
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full border-2 border-blue-500 text-blue-600 font-semibold text-lg mb-4 transition-colors group-hover:bg-blue-600 group-hover:text-white">
              {step.number}
            </div>
            <h3 className="font-semibold text-lg">{step.title}</h3>
            <p className="mt-2 text-sm text-neutral-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BookServiceSteps;
