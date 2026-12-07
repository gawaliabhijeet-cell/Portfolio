import CtaButton from "./CtaButton";
import Reveal from "./Reveal";

const SERVICES = [
  {
    num: "01",
    title: "UI/UX Strategy & Systems",
    desc: "Conversion-focused wireframes, design tokens, and responsive component architectures tailored to your audience.",
  },
  {
    num: "02",
    title: "High-Converting Landing Pages",
    desc: "Editorial storytelling paired with unmistakable value propositions and frictionless booking or purchase flows.",
  },
  {
    num: "03",
    title: "Scroll & Motion Engineering",
    desc: "Silky 60–120fps canvas sequences, micro-interactions, and GPU-composited transitions that elevate brand perception.",
  },
  {
    num: "04",
    title: "Full-Stack Delivery",
    desc: "Clean, accessible production code optimized for Core Web Vitals, SEO, and effortless future scaling.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-21 py-16 sm:py-24">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] sm:w-[min(1180px,calc(100%-48px))]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.25fr] lg:gap-16">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#f7f3ef]/75">
              <span aria-hidden="true" className="text-[#ff7c3a]">
                ✦
              </span>
              Services &amp; Craft
            </p>
            <h2 className="mt-2.5 mb-4.5 font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.04] text-white">
              I strive to pay attention to the smallest details
            </h2>
            <p className="mb-6 max-w-[44ch] text-[15px] text-[#f7f3ef]/72">
              Every interaction, typographic hierarchy, and transition is engineered to earn trust within seconds and guide visitors cleanly toward action.
            </p>
            <CtaButton label="Discuss Your Build" />
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <Reveal key={service.num}>
                <article className="h-full rounded-[18px] border border-white/10 bg-[#180d08]/75 p-6 backdrop-blur-md transition duration-250 hover:-translate-y-1 hover:border-[#f26422]/40">
                  <span className="mb-2.5 inline-block font-display text-lg text-[#ff7c3a]">
                    {service.num}
                  </span>
                  <h3 className="mb-2 font-display text-2xl text-white">
                    {service.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#f7f3ef]/72">
                    {service.desc}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
