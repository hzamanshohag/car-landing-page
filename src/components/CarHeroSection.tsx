"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


import img1 from "../img/1.png";
import img2 from "../img/2.png";
import img3 from "../img/3.png";
import Image from "next/image";

interface CalendarPaneProps {
  STARTS_ON_MONDAY: boolean;
  monthLabel: string;
  view: { month: number; year: number }; // Update view to accept an object with month and year
  prevMonth: () => void;
  nextMonth: () => void;
  gridDates: Date[]; // Assuming gridDates is an array of Date objects
  selectedDate: Date | null; // Assuming selectedDate can be a Date object or null if no date is selected
  setSelectedDate: (date: Date | null) => void; // Function to set selected date
  isSameDay: (date1: Date, date2: Date) => boolean; // Function to compare two dates
}



const carsData = [
  {
    id: 1,
    imageUrl: img1,
    alt: "Red Sports Car",
  },
  {
    id: 2,
    imageUrl: img2,
    alt: "White BMW SUV",
  },
  {
    id: 3,
    imageUrl: img3,
    alt: "Black Mercedes Sedan",
  },
];
// Car images for the right-side hero slider
const CAR_IMAGES = [
  "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
  "https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg",
  "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg",
];

const CarHeroSection: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
    const [isClient, setIsClient] = useState(false);

  const images = CAR_IMAGES;
  const [, setIdx] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [images.length]);

  // lock body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      const { overflow } = document.body.style;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = overflow;
      };
    }
  }, [isOpen]);

  const [view, setView] = React.useState(() => {
    const d = new Date();
    return { month: d.getMonth(), year: d.getFullYear() };
  });
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

  const STARTS_ON_MONDAY = true;
  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
  const addDays = (d: Date, n: number) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

  const monthLabel = new Date(view.year, view.month, 1).toLocaleString(
    "en-US",
    { month: "long" }
  );
  const firstDayRaw = new Date(view.year, view.month, 1).getDay();
  const firstDay = STARTS_ON_MONDAY
    ? firstDayRaw === 0
      ? 6
      : firstDayRaw - 1
    : firstDayRaw;
  const gridStart = addDays(new Date(view.year, view.month, 1), -firstDay);
  const gridKey = `${view.year}-${view.month}-${STARTS_ON_MONDAY}`;
  const gridDates: Date[] = React.useMemo(
    () => Array.from({ length: 42 }, (_, i) => addDays(gridStart, i)),
    [gridKey]
  );

  const prevMonth = () =>
    setView((v) => ({
      month: (v.month + 11) % 12,
      year: v.month === 0 ? v.year - 1 : v.year,
    }));
  const nextMonth = () =>
    setView((v) => ({
      month: (v.month + 1) % 12,
      year: v.month === 11 ? v.year + 1 : v.year,
    }));

  const times = React.useMemo(
    () =>
      Array.from(
        { length: 48 },
        (_, i) =>
          `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`
      ),
    []
  );

  const [form, setForm] = useState({
    name: "",
    carModel: "",
    number: "",
    problem: "",
    others: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(JSON.stringify(form, null, 2));
  };
  const [currentCarIndex, setCurrentCarIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCarIndex((prevIndex) => (prevIndex + 1) % carsData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Ensuring the code runs only on the client
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Render a fallback (e.g., a static image or loading state) while on the server
    return (
      <img
        src={carsData[currentCarIndex].imageUrl.src}
        alt={carsData[currentCarIndex].alt}
        className="w-full h-full object-contain"
      />
    );
  }

  return (
    <div className="w-full bg-white rounded-2xl 2xl:rounded-[32px]">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-10 2xl:px-16 pt-6 lg:pt-10 2xl:pt-14">
        <header className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 xl:gap-14 2xl:gap-20">
          {/* Left Section */}
          <div className="max-w-xl xl:max-w-2xl lg:flex-1">
            <h1 className="font-semibold tracking-tight text-center lg:text-left text-[28px] sm:text-[36px] lg:text-[56px] xl:text-[64px] 2xl:text-[80px] leading-tight">
              Your <span className="text-blue-600">Car</span> Our{" "}
              <span className="text-blue-600">Care</span>
            </h1>
            <p className="mt-3 text-center lg:text-left text-sm sm:text-base lg:text-lg 2xl:text-xl text-neutral-600">
              Fast, reliable car repair scheduling and a full range of quality
              vehicle parts—just a click away.
            </p>

            <div className="mt-6 flex items-center flex-wrap lg:justify-start justify-center gap-3 sm:gap-4">
              <button
                onClick={() => setIsOpen(true)}
                className="px-5 sm:px-6 lg:px-8 py-2.5 lg:py-3.5 rounded-full bg-blue-600 text-white font-medium shadow-sm hover:shadow-md active:scale-[.98] transition-all text-sm sm:text-base min-w-[9rem]"
              >
                Book Now
              </button>
            </div>
          </div>
          {/* Car Slider */}
          <div className="lg:flex-1 w-full flex items-center justify-center mt-6 lg:mt-0">
            <div className="relative w-full max-w-[520px] sm:max-w-[640px] lg:max-w-[560px] xl:max-w-[680px] 2xl:max-w-[880px] aspect-[16/10] overflow-hidden rounded-2xl shadow-md">
              <div className="absolute -inset-4" />

              {/* Car Slider */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCarIndex}
                  className="absolute w-full h-full"
                  initial={{
                    x: -50, // Start from left side
                    y: -150, // Start from top
                    opacity: 0,
                    scale: 0.3,
                    rotate: -20,
                  }}
                  animate={{
                    x: 0, // Center the car
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                  }}
                  exit={{
                    x: -60, // Exit to the right side
                    y: 150, // Exit towards the bottom-right
                    opacity: 0,
                    scale: 0.2,
                    rotate: 20,
                  }}
                  transition={{
                    duration: 2.2,
                    ease: [0.25, 0.1, 0.25, 1],
                    opacity: { duration: 1.4, ease: "easeInOut" },
                    scale: { duration: 2.0, ease: [0.34, 1.56, 0.64, 1] },
                    rotate: { duration: 2.2, ease: "easeInOut" },
                    x: { duration: 2.2, ease: [0.25, 0.1, 0.25, 1] },
                    y: { duration: 2.2, ease: [0.25, 0.1, 0.25, 1] },
                  }}
                >
                  <div className="relative w-full h-full">
                    {/* Car shadow with scaling animation */}
                    <motion.div
                      className="absolute -bottom-2 left-2 w-full h-4 bg-black/10 rounded-full blur-sm transform scale-x-110"
                      initial={{ scale: 0.3, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.2, opacity: 0 }}
                      transition={{ duration: 2.0, ease: "easeInOut" }}
                    ></motion.div>

                    {/* Car image with enhanced scaling animation */}
                    <motion.img
                      src={carsData[currentCarIndex].imageUrl.src}
                      alt={carsData[currentCarIndex].alt}
                      className="w-full h-full object-contain filter drop-shadow-2xl hover:drop-shadow-[0_35px_60px_rgba(0,0,0,0.3)] transition-all duration-500"
                      initial={{ scale: 0.3 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.2 }}
                      transition={{
                        scale: { duration: 2.0, ease: [0.34, 1.56, 0.64, 1] },
                      }}
                    />

                    {/* Shine effect with scaling consideration */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full animate-[shine_3s_ease-in-out_infinite]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.5 }}
                    ></motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          {/* Booking form */}{" "}
          <div className="lg:flex-1 w-full flex items-center justify-center">
            {" "}
            <div className="w-full max-w-sm bg-white shadow-lg rounded-2xl p-5">
              {" "}
              <h2 className="text-xl font-semibold mb-4">
                Book Your Schedule
              </h2>{" "}
              <form onSubmit={handleSubmit} className="space-y-3">
                {" "}
                {/* Name */}{" "}
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-neutral-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                />{" "}
                {/* Car Model */}{" "}
                <input
                  type="text"
                  name="carModel"
                  placeholder="Car Model"
                  value={form.carModel}
                  onChange={handleChange}
                  className="w-full border border-neutral-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                />{" "}
                {/* Number */}{" "}
                <input
                  type="text"
                  name="number"
                  placeholder="Number"
                  value={form.number}
                  onChange={handleChange}
                  className="w-full border border-neutral-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                />{" "}
                {/* Problem Dropdown */}{" "}
                <select
                  name="problem"
                  value={form.problem}
                  onChange={handleChange}
                  className="w-full border border-neutral-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                >
                  {" "}
                  <option value="">Select a Problem</option>{" "}
                  <option value="Problem 1">Problem 1</option>{" "}
                  <option value="Problem 2">Problem 2</option>{" "}
                  <option value="Problem 3">Problem 3</option>{" "}
                </select>{" "}
                {/* Others */}{" "}
                <div>
                  {" "}
                  <label className="text-xs text-neutral-500 ml-1">
                    {" "}
                    Others{" "}
                  </label>{" "}
                  <textarea
                    name="others"
                    rows={2}
                    placeholder="Other Problems"
                    value={form.others}
                    onChange={handleChange}
                    className="w-full border border-neutral-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                  />{" "}
                </div>{" "}
                {/* Submit */}{" "}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-all"
                >
                  {" "}
                  Book Now{" "}
                </button>{" "}
              </form>{" "}
            </div>{" "}
          </div>
        </header>
      </div>
      {/* Add the gradient to the bottom of the hero section */}
      {/* <div className="w-full h-12 bg-gradient-to-t from-blue-600 via-blue-400 to-transparent"></div> */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-2 sm:px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
              onClick={() => setIsOpen(false)}
            />

            {/* Modal */}
            <motion.div
              className="
                relative w-full max-w-[95%] sm:max-w-2xl md:max-w-3xl lg:max-w-5xl
                bg-white rounded-[20px] shadow-2xl
                h-[calc(100dvh-2rem)] md:h-auto md:max-h-[90vh]
                flex flex-col overflow-y-auto md:overflow-hidden
              "
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
            >
              <button
                aria-label="Close"
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 rounded-full p-2 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              {/* Content grid */}
              <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[260px_1fr_260px]">
                {/* Left */}
                <div className="p-5 sm:p-6 md:p-6 overflow-y-auto min-h-0">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight">
                    Book Now
                  </h2>
                  <p className="text-neutral-500 mt-1 text-sm">
                    Book your shift
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <Image
                      src="https://i.pravatar.cc/64?img=12"
                      alt="User avatar"
                      className="h-10 w-10 rounded-full"
                      width={64}
                      height={64}
                    />
                    <div className="text-sm font-medium">User name</div>
                  </div>

                  <div className="mt-4 space-y-3 text-neutral-700">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-neutral-300">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-3-3.87M4 21v-2a4 4 0 0 1 3-3.87" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </span>
                      <span>User name</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-neutral-300">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </span>
                      <span>Time</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-neutral-600 leading-6">
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco
                    laboris nisi ut aliquip ex ea commodo con.
                  </p>
                  <p className="mt-3 text-sm text-neutral-600 leading-6">
                    Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id es.
                  </p>

                  <ul className="mt-4 text-sm text-neutral-700 space-y-1 list-disc pl-5">
                    <li>Mitsubishi</li>
                    <li>Nintendo</li>
                    <li>eBay</li>
                    <li>Bank of America</li>
                    <li>LOréal</li>
                  </ul>
                </div>

                {/* Calendar */}
                <CalendarPane
                  STARTS_ON_MONDAY={STARTS_ON_MONDAY}
                  monthLabel={monthLabel}
                  view={view}
                  prevMonth={prevMonth}
                  nextMonth={nextMonth}
                  gridDates={gridDates}
                  selectedDate={selectedDate}
                  setSelectedDate={setSelectedDate}
                  isSameDay={isSameDay}
                />

                {/* Availability + sticky action */}
                <AvailabilityPane
                  times={times}
                  selectedTime={selectedTime}
                  setSelectedTime={setSelectedTime}
                  selectedDate={selectedDate}
                  onBook={() => {
                    if (!selectedDate || !selectedTime) return;
                    alert(
                      `Booked ${selectedDate.toDateString()} at ${selectedTime}`
                    );
                    setIsOpen(false);
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// calendar pane extracted for clarity (same logic as before, with min-h-0)
const CalendarPane: React.FC<CalendarPaneProps> = ({
  STARTS_ON_MONDAY,
  monthLabel,
  view,
  prevMonth,
  nextMonth,
  gridDates,
  selectedDate,
  setSelectedDate,
  isSameDay,
}) => (
  <div className="border-t md:border-t-0 md:border-x border-neutral-200 p-4 sm:p-6 overflow-y-auto min-h-0">
    <div className="flex items-center justify-between">
      <button
        onClick={prevMonth}
        className="p-2 rounded-lg hover:bg-neutral-100"
        aria-label="Previous month"
      >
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
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <div className="text-base sm:text-lg font-semibold whitespace-nowrap">
        {monthLabel} {view.year}
      </div>
      <button
        onClick={nextMonth}
        className="p-2 rounded-lg hover:bg-neutral-100"
        aria-label="Next month"
      >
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
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>

    <div className="mt-3 grid grid-cols-7 text-center text-[11px] sm:text-xs md:text-sm">
      {(STARTS_ON_MONDAY
        ? ["M", "T", "W", "T", "F", "S", "S"]
        : ["S", "M", "T", "W", "T", "F", "S"]
      ).map((d, i) => (
        <div
          key={d + i}
          className={`${
            i === 5 || i === 6 ? "text-red-500" : "text-neutral-500"
          }`}
        >
          {d}
        </div>
      ))}
    </div>

    <div className="mt-2 grid grid-cols-7 gap-x-1 gap-y-1 sm:gap-x-2 sm:gap-y-2 select-none">
      {gridDates.map((date: Date) => {
        const inCurrentMonth = date.getMonth() === view.month;
        const today = new Date();
        const isToday = isSameDay(date, today);
        const isSel = selectedDate ? isSameDay(date, selectedDate) : false;
        const isPast =
          date <
          new Date(
            new Date().getFullYear(),
            new Date().getMonth(),
            new Date().getDate()
          );
        return (
          <button
            key={date.toISOString()}
            onClick={() => !isPast && setSelectedDate(date)}
            disabled={isPast && !isToday}
            className={`inline-grid place-items-center rounded-full font-medium transition-colors aspect-square w-full max-w-[32px] sm:max-w-[36px] md:max-w-[40px] leading-none text-[11px] sm:text-xs md:text-sm tabular-nums ${
              isSel
                ? "bg-[#1E73FF] text-white"
                : inCurrentMonth
                ? "text-neutral-800 hover:bg-neutral-100"
                : "text-neutral-400"
            } ${isPast && !isToday ? "opacity-40 cursor-not-allowed" : ""}`}
          >
            <span className="relative">
              {date.getDate()}
              {isToday && !isSel && (
                <span className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
              )}
            </span>
          </button>
        );
      })}
    </div>
  </div>
);

const AvailabilityPane: React.FC<{
  times: string[];
  selectedTime: string | null;
  setSelectedTime: (t: string) => void;
  selectedDate: Date | null;
  onBook: () => void;
}> = ({ times, selectedTime, setSelectedTime, selectedDate, onBook }) => {
  return (
    <div className="p-5 sm:p-6 md:p-6 overflow-y-auto min-h-0 flex flex-col">
      <h3 className="text-lg sm:text-xl md:text-2xl font-semibold">
        Availability
      </h3>
      <p className="text-neutral-500 text-sm">Choose a 30-minute slot</p>

      {/* Scrollable list */}
      <div className="mt-4 border border-neutral-200 rounded-xl max-h-[40vh] md:max-h-[50vh] overflow-y-auto divide-y">
        {times.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedTime(t)}
            className={`w-full flex items-center justify-start px-3 sm:px-4 h-9 sm:h-10 md:h-11 text-left transition-colors ${
              selectedTime === t
                ? "bg-neutral-900 text-white"
                : "hover:bg-neutral-100"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Sticky footer action (mobile-friendly) */}
      <div className="mt-6 sticky bottom-0 bg-white pt-4 -mb-4">
        <button
          onClick={onBook}
          disabled={!selectedDate || !selectedTime}
          className="w-full h-11 md:h-12 rounded-full bg-gradient-to-r from-[#1E73FF] to-[#0A59FF] text-white font-semibold disabled:opacity-50"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default CarHeroSection;
