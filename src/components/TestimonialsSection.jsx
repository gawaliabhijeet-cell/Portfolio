import Reveal from "./Reveal";

const TESTIMONIALS = [
  {
    quote:
      "“Abhijeet transformed our outdated site into a focused consultation engine. Within three weeks of launch, inbound legal inquiries more than doubled.”",
    initials: "AL",
    bg: "from-orange-500 to-amber-700",
    name: "Alexander Vance",
    role: "Managing Partner, Vance Legal",
  },
  {
    quote:
      "“The attention to visual pacing and mobile responsiveness was unmatched. Every scroll interaction feels intentional and effortless.”",
    initials: "MK",
    bg: "from-rose-400 to-rose-800",
    name: "Maya Klein",
    role: "Brand Director, KeyPharma",
  },
  {
    quote:
      "“Fast communication, crystal-clear structure, and zero compromises on polish. Easily the smoothest web launch our agency has shipped.”",
    initials: "DN",
    bg: "from-violet-400 to-purple-800",
    name: "Daniel Navon",
    role: "Founder, Hebrew Marketing",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-21 py-16 sm:py-24">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] sm:w-[min(1180px,calc(100%-48px))]">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#f7f3ef]/75">
              <span aria-hidden="true" className="text-[#ff7c3a]">
                ✦
              </span>
              Client Stories
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.04] text-white">
              What Clients Say After Launch
            </h2>
          </div>

          <span className="rounded-full border border-[#f26422]/35 bg-[#eb5e1e]/15 px-3.5 py-2 text-xs font-semibold text-[#ffd3bd]">
            ★ 4.98 / 5.0 Average Rating
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-4.5 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <Reveal key={item.name}>
              <blockquote className="flex h-full flex-col justify-between gap-5 rounded-[18px] border border-white/10 bg-[#180d08]/75 p-6 backdrop-blur-md">
                <p className="text-[14.5px] leading-[1.65] text-[#fff8f2]/88">
                  {item.quote}
                </p>
                <footer className="flex items-center gap-3">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-[#1b0e07] bg-gradient-to-br ${item.bg} text-[11px] font-bold text-white`}
                  >
                    {item.initials}
                  </span>
                  <div>
                    <strong className="block text-[13.5px] text-white">
                      {item.name}
                    </strong>
                    <span className="text-xs text-[#f7f3ef]/50">{item.role}</span>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
