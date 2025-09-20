"use client";
import React from "react";

type CTAProps = {
  bg?: string;
  title?: string;
  placeholder?: string;
  buttonLabel?: string;
  onSubmit?: (email: string) => void;
};

const RepairCTA: React.FC<CTAProps> = ({
  bg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXRSxRdZgaGHNtR8ywuc7COHRQp7to3_qnTQ&s",
  title = "Book your repair today or shop for parts — get your car road-ready now.",
  placeholder = "Enter your email",
  buttonLabel = "Contact Us",
  onSubmit,
}) => {
  const [email, setEmail] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(email);
    // demo action
    if (!onSubmit)
      alert(`Thanks! We'll reach out to: ${email || "(no email)"}`);
    setEmail("");
  };

  return (
    <section className="relative isolate w-full">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      {/* Dark overlay + soft vignette */}
      <div className="absolute inset-0 -z-10 bg-black/55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <h2 className="text-center text-white font-semibold tracking-tight text-2xl sm:text-3xl lg:text-5xl leading-tight">
          {title}
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-6 sm:mt-8 flex flex-col items-center gap-4"
          aria-label="Contact form"
        >
          {/* Input pill */}
          <label className="sr-only" htmlFor="cta-email">
            Email address
          </label>
          <input
            id="cta-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            required
            className="
              w-full sm:w-[560px] h-14 sm:h-16
              rounded-full bg-white/95 text-neutral-800 placeholder:text-neutral-400
              px-6 sm:px-8 text-base sm:text-lg
              shadow-lg ring-1 ring-white/60 focus:ring-2 focus:ring-blue-500 outline-none
            "
          />

          {/* Button pill */}
          <button
            type="submit"
            className="
              inline-flex items-center justify-center
              rounded-full bg-blue-600 hover:bg-blue-700
              text-white font-semibold
              h-11 sm:h-12 px-6 sm:px-8
              shadow-md active:scale-[.98] transition
            "
          >
            {buttonLabel}
          </button>
        </form>
      </div>
    </section>
  );
};

export default RepairCTA;
