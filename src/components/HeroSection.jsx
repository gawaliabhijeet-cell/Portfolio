import { forwardRef } from "react";
import CtaButton from "./CtaButton";

const AVATARS = [
  { initials: "AM", bg: "from-orange-500 to-amber-700" },
  { initials: "KL", bg: "from-sky-400 to-blue-700" },
  { initials: "DR", bg: "from-rose-400 to-rose-800" },
  { initials: "SR", bg: "from-emerald-400 to-emerald-800" },
  { initials: "JT", bg: "from-violet-400 to-purple-800" },
];

const HeroSection = forwardRef(function HeroSection(_, ref) {
  return (
    <section ref={ref} id="top" className="relative h-[135vh] sm:h-[160vh]">
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-end pt-22 pb-6 sm:pb-11">
        <div className="mx-auto flex h-full min-h-0 w-[min(1180px,calc(100%-32px))] flex-col justify-between sm:w-[min(1180px,calc(100%-48px))]">
          {/* Centerpiece Giant Typography */}
          <div className="mt-4 sm:mt-10 md:mt-16">
            <p className="mb-0.5 font-display text-lg tracking-wide text-[#fff5ec]/90 sm:text-2xl">
              Hi, I am
            </p>
            <h1
              aria-label="Abhijeet Gawali"
              className="flex select-none items-center justify-between gap-3 font-display text-[clamp(2.5rem,12.5vw,3.9rem)] leading-[0.88] font-bold tracking-[-0.02em] drop-shadow-[0_12px_42px_rgba(0,0,0,0.35)] sm:grid sm:grid-cols-[1fr_minmax(130px,24vw)_1fr] sm:gap-0 sm:text-[clamp(3.2rem,9.8vw,9.4rem)]"
            >
              <span className="bg-gradient-to-b from-white from-35% to-[#ffe8d6]/80 bg-clip-text text-left text-transparent sm:pr-[0.04em] sm:text-right">
                Abhijeet
              </span>
              <span aria-hidden="true" className="hidden sm:block" />
              <span className="bg-gradient-to-b from-white from-35% to-[#ffe8d6]/80 bg-clip-text text-left text-transparent sm:pl-[0.04em]">
                Gawali
              </span>
            </h1>
          </div>

          {/* Bottom Pitch + Social Proof Card */}
          <div className="mt-auto flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-[440px]">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#f7f3ef]/75">
                <span aria-hidden="true" className="text-[#ff7c3a]">
                  ✦
                </span>
                Trusted by 200+ clients
              </p>
              <h2 className="mt-2 mb-5 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.04] tracking-[0.01em] text-white">
                Websites that turn
                <br />
                visitors into clients
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                <CtaButton />
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 px-1 py-2 text-[13px] font-medium text-[#f7f3ef]/75 transition hover:translate-x-0.5 hover:text-white"
                >
                  <span>View My Work</span>
                  <span aria-hidden="true">↘</span>
                </a>
              </div>
            </div>

            <aside
              aria-label="Client satisfaction stats"
              className="w-full max-w-[300px] rounded-[18px] border border-[#f26422]/35 bg-[#140a05]/75 p-4.5 shadow-[0_20px_44px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 100%, rgba(235, 94, 30, 0.28), transparent 65%)",
              }}
            >
              <div className="mb-3 flex items-center gap-2.5">
                <div aria-hidden="true" className="flex items-center">
                  {AVATARS.map((av, idx) => (
                    <span
                      key={av.initials}
                      className={`grid h-[30px] w-[30px] place-items-center rounded-full border-2 border-[#1b0e07] bg-gradient-to-br ${av.bg} text-[10px] font-bold text-white ${
                        idx > 0 ? "-ml-2" : ""
                      }`}
                    >
                      {av.initials}
                    </span>
                  ))}
                </div>
                <a
                  href="#testimonials"
                  aria-label="Read client testimonials"
                  className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#120804] transition-transform hover:scale-105"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3.5 w-3.5"
                  >
                    <path
                      d="M6 3.5L10.5 8 6 12.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
              <p className="text-[13px] font-semibold text-white">
                99.6% Of My Clients Are Satisfied
              </p>
              <p className="mt-0.5 mb-3 text-[11px] text-[#f7f3ef]/70">
                → Be One Of Them Today
              </p>
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#f7f3ef]/75">
                  Free Consultation
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#f7f3ef]/75">
                  24h Response
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
});

export default HeroSection;
