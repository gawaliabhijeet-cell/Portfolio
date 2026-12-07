import Reveal from "./Reveal";

export default function LogosBand() {
  return (
    <section
      aria-label="Featured client brands"
      className="border-y border-white/[0.06] bg-[#0c0603]/60 py-8"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] sm:w-[min(1180px,calc(100%-48px))]">
        <Reveal className="grid grid-cols-2 items-center gap-5 sm:grid-cols-3 lg:grid-cols-6">
          <div
            aria-label="Wistex"
            className="flex justify-center text-white/60 transition hover:-translate-y-0.5 hover:text-white"
          >
            <svg viewBox="0 0 130 32" fill="currentColor" className="h-8 w-full max-w-[120px]">
              <text
                x="65"
                y="22"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
                fontSize="18"
                letterSpacing="0.04em"
                opacity="0.7"
              >
                Wistex
              </text>
            </svg>
          </div>

          <div
            aria-label="Dixie Downs"
            className="flex justify-center text-white/60 transition hover:-translate-y-0.5 hover:text-white"
          >
            <svg viewBox="0 0 140 36" fill="currentColor" className="h-8 w-full max-w-[120px]">
              <circle cx="24" cy="18" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
              <path
                d="M20 18l3 3 5-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <text x="42" y="16" fontFamily="Antonio, sans-serif" fontSize="13" letterSpacing="0.08em">
                DIXIE
              </text>
              <text x="42" y="28" fontFamily="Antonio, sans-serif" fontSize="11" letterSpacing="0.08em">
                DOWNS
              </text>
            </svg>
          </div>

          <div
            aria-label="Rogue"
            className="flex justify-center text-white/60 transition hover:-translate-y-0.5 hover:text-white"
          >
            <svg viewBox="0 0 120 32" fill="currentColor" className="h-8 w-full max-w-[120px]">
              <text
                x="56"
                y="22"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="20"
                letterSpacing="-0.03em"
              >
                rogue
              </text>
              <circle cx="91" cy="21" r="2.8" fill="#46D6C8" />
            </svg>
          </div>

          <div
            aria-label="Perfect"
            className="flex justify-center text-white/60 transition hover:-translate-y-0.5 hover:text-white"
          >
            <svg viewBox="0 0 130 34" fill="currentColor" className="h-8 w-full max-w-[120px]">
              <path
                d="M20 20c3-7 9-10 15-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <text
                x="72"
                y="21"
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontStyle="italic"
                fontWeight="700"
                fontSize="19"
              >
                Perfect
              </text>
            </svg>
          </div>

          <div
            aria-label="CD.PET"
            className="flex justify-center text-white/60 transition hover:-translate-y-0.5 hover:text-white"
          >
            <svg viewBox="0 0 130 32" fill="currentColor" className="h-8 w-full max-w-[120px]">
              <path d="M22 20c-3-4-2-9 2-11s9 0 10 4c-3 0-6 2-8 7z" />
              <text
                x="40"
                y="22"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="16"
                letterSpacing="0.03em"
              >
                CD.PET
              </text>
            </svg>
          </div>

          <div
            aria-label="Trava"
            className="flex justify-center text-white/60 transition hover:-translate-y-0.5 hover:text-white"
          >
            <svg viewBox="0 0 120 32" fill="currentColor" className="h-8 w-full max-w-[120px]">
              <text
                x="60"
                y="22"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
                fontSize="19"
                letterSpacing="-0.01em"
                opacity="0.85"
              >
                Trava
              </text>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
