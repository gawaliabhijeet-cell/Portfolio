import CtaButton from "./CtaButton";
import Reveal from "./Reveal";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-21 py-16 sm:py-24">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] sm:w-[min(1180px,calc(100%-48px))]">
        <Reveal className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[0.85fr_1.45fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#f7f3ef]/75">
              <span aria-hidden="true" className="text-[#ff7c3a]">
                ✦
              </span>
              About Me
            </p>
          </div>

          <div>
            <p className="mb-7 font-display text-[clamp(1.7rem,2.75vw,2.55rem)] leading-[1.24] tracking-[0.01em] text-[#f5efe9]">
              Hey there, I’m Abhijeet Gawali — a web developer and UI/UX designer. I bridge the gap between aesthetic brilliance and technical precision. I don’t just build sites that look expensive; I build systems designed to scale your business and dominate your niche.
            </p>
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
        </Reveal>
      </div>
    </section>
  );
}
