const ITEMS = [
  "6 YEARS EXPERIENCE",
  "299+ DELIVERIES",
  "99% POSITIVE REVIEWS",
  "6 YEARS EXPERIENCE",
  "299+ DELIVERIES",
  "99% POSITIVE REVIEWS",
];

function MarqueeGroup({ hidden = false }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-8 pr-8 font-display text-[clamp(1.45rem,2.8vw,2.25rem)] tracking-[0.04em] whitespace-nowrap text-[#fff5ec]/92"
    >
      {ITEMS.map((text, idx) => (
        <span key={`${text}-${idx}`} className="inline-flex items-center gap-8">
          <span>{text}</span>
          <span aria-hidden="true" className="text-[0.8em] text-[#ff7c3a]">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function MarqueeBand() {
  return (
    <section
      aria-label="Key achievements"
      className="overflow-hidden border-y border-white/10 bg-[#0e0704]/85 py-5 backdrop-blur-sm"
    >
      <div className="animate-marquee flex w-max">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  );
}
