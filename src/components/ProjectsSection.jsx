import { useState } from "react";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";

const PROJECTS = {
  alexander: {
    tag: "Web Design",
    title: "Lawyer Alexander’s Landing Page",
    subtitle: "Designed To Turn Visitors Into Consultation Bookings.",
    desc: "High-authority legal landing page built to establish immediate credibility and turn organic and paid traffic into scheduled consultations.",
    highlights: [
      "Focused above-the-fold trust signals and case-win metrics",
      "Streamlined 2-step consultation booking flow",
      "Responsive editorial typography with warm gold-dark contrast",
    ],
  },
  trava: {
    tag: "Web Development",
    title: "KeyPharma Company’s Trava Product Website",
    subtitle: "Built To Guide Customers From Discovery To Purchase.",
    desc: "Mobile-first e-commerce product showcase guiding health-conscious travelers smoothly from ingredient discovery to checkout.",
    highlights: [
      "Interactive product benefits breakdown and dosage guide",
      "Sub-second page loads with optimized media delivery",
      "Frictionless mobile checkout journey",
    ],
  },
  hebrew: {
    tag: "Web Development",
    title: "Hebrew Marketing Agency’s Website",
    subtitle: "Showcases services and attracts new business clients.",
    desc: "Bold agency showcase engineered to highlight growth case studies, clarify service tiers, and capture qualified B2B retainers.",
    highlights: [
      "Dynamic service showcase with clear ROI framing",
      "Custom interactive case-study previews",
      "High-contrast lime and charcoal visual identity",
    ],
  },
  robert: {
    tag: "Web Design",
    title: "Robert’s Legal Landing Page",
    subtitle: "Converts first-time visitors into legal leads.",
    desc: "Conversion-centered legal presence designed to reassure first-time visitors and drive direct phone and form inquiries.",
    highlights: [
      "Clear practice-area hierarchy and attorney profile",
      "Dedicated lead-capture blocks across mobile and tablet",
      "24/7 rapid-response intake UX",
    ],
  },
};

function ProjectCard({ projectKey, onSelect, children }) {
  const item = PROJECTS[projectKey];
  return (
    <Reveal>
      <article
        tabIndex={0}
        onClick={() => onSelect(item)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(item);
          }
        }}
        className="group cursor-pointer outline-none"
      >
        {children}
        <div className="pt-3.5">
          <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] tracking-[0.01em] text-white">
            {item.title}
          </h3>
          <p className="mt-1 mb-2.5 text-[13px] text-[#f7f3ef]/72">{item.subtitle}</p>
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#f7f3ef]/75">
            {item.tag}
          </span>
        </div>
      </article>
    </Reveal>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-21 py-16 sm:py-24">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] sm:w-[min(1180px,calc(100%-48px))]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col gap-10 lg:gap-14">
            <ProjectCard projectKey="alexander" onSelect={setSelectedProject}>
              <div
                className="relative grid aspect-[16/10.5] place-items-center overflow-hidden rounded-[18px] border border-white/10 p-5 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#f26422]/40 group-hover:shadow-[0_22px_48px_rgba(0,0,0,0.55)] group-focus-visible:-translate-y-1 group-focus-visible:border-[#f26422]/40"
                style={{
                  background:
                    "radial-gradient(circle at 50% 35%, #d6bb77 0%, #6d582b 75%, #2b210e 100%)",
                }}
              >
                <span className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 font-serif text-[clamp(2.8rem,6vw,4.8rem)] font-bold tracking-tight whitespace-nowrap text-white/40">
                  Lawyer
                </span>
                <div className="relative z-10 flex w-[82%] flex-col items-center transition-transform duration-300 group-hover:scale-[1.03]">
                  <div
                    className="flex aspect-[16/10] w-full flex-col justify-between rounded-[10px] border-4 border-[#151515] px-3.5 py-3 text-[#f8f1df] shadow-[0_18px_34px_rgba(0,0,0,0.45)]"
                    style={{
                      background:
                        "linear-gradient(135deg, #1b1711 0%, #3d311a 60%, #16130d 100%)",
                    }}
                  >
                    <div className="flex items-center justify-between text-[10px] tracking-[0.08em]">
                      <span>ALEXANDER</span>
                      <span className="rounded-full bg-[#d8b15a] px-2 py-0.5 font-bold text-[#15120c]">
                        Book Call
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2.5">
                      <div>
                        <small className="block text-[9px] text-[#d8b15a]">12K+ Cases Won</small>
                        <strong className="font-serif text-[clamp(0.85rem,1.3vw,1.15rem)] leading-[1.15]">
                          Your Trusted Legal Guidance
                        </strong>
                      </div>
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#d8b15a]/50 bg-[#d8b15a]/15 text-lg">
                        ⚖
                      </div>
                    </div>
                    <div className="font-serif text-[clamp(1rem,1.7vw,1.45rem)] font-bold opacity-90">
                      Alexander
                    </div>
                  </div>
                  <div className="h-4 w-[22%] rounded-b-md bg-gradient-to-b from-[#1a1a1a] to-[#333]" />
                </div>
              </div>
            </ProjectCard>

            <ProjectCard projectKey="hebrew" onSelect={setSelectedProject}>
              <div
                className="relative grid aspect-[16/10.5] place-items-center overflow-hidden rounded-[18px] border border-white/10 p-5 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#f26422]/40 group-hover:shadow-[0_22px_48px_rgba(0,0,0,0.55)] group-focus-visible:-translate-y-1 group-focus-visible:border-[#f26422]/40"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, #e5ff80 0%, #a5c93b 48%, #222914 100%)",
                }}
              >
                <div className="relative z-10 flex w-[84%] -rotate-3 flex-col items-center transition-transform duration-300 group-hover:scale-[1.03]">
                  <div className="aspect-[16/10] w-[92%] rounded-t-[10px] rounded-b-[4px] border-4 border-[#1e2022] bg-white px-3.5 py-3 shadow-[0_18px_36px_rgba(0,0,0,0.35)]">
                    <div className="flex h-full flex-col justify-between text-[#141712]">
                      <div className="flex gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="w-fit rounded-full bg-[#d9f94e] px-2 py-0.5 text-[9px] font-bold tracking-[0.06em]">
                        GROWTH PARTNER
                      </span>
                      <h4 className="text-[clamp(0.78rem,1.2vw,1rem)] leading-[1.2] font-bold">
                        We turn bold brands into category leaders
                      </h4>
                      <div className="grid grid-cols-3 gap-1.5">
                        <span className="h-5 rounded-md bg-slate-100" />
                        <span className="h-5 rounded-md bg-slate-100" />
                        <span className="h-5 rounded-md bg-slate-100" />
                      </div>
                      <span className="w-fit rounded-full bg-[#141712] px-2.5 py-1 text-[9px] font-semibold text-[#d9f94e]">
                        Explore Services
                      </span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full rounded-t-[2px] rounded-b-[10px] bg-gradient-to-b from-[#98a2b3] to-[#475467]" />
                </div>
              </div>
            </ProjectCard>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-10 lg:gap-14">
            <Reveal className="py-2">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#f7f3ef]/75">
                <span aria-hidden="true" className="text-[#ff7c3a]">
                  ✦
                </span>
                Some Recent Projects
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.04] tracking-[0.01em] text-white">
                Selected Work That Delivers Results
              </h2>
            </Reveal>

            <ProjectCard projectKey="trava" onSelect={setSelectedProject}>
              <div
                className="relative grid aspect-[16/10.5] place-items-center overflow-hidden rounded-[18px] border border-white/10 p-5 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#f26422]/40 group-hover:shadow-[0_22px_48px_rgba(0,0,0,0.55)] group-focus-visible:-translate-y-1 group-focus-visible:border-[#f26422]/40"
                style={{
                  background:
                    "radial-gradient(circle at 50% 30%, #f1f7fc 0%, #c6ddf0 52%, #1d3557 100%)",
                }}
              >
                <span className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 text-[clamp(2.8rem,6vw,4.8rem)] font-bold tracking-[-0.03em] whitespace-nowrap text-[#1b5ea8]/50">
                  Trava
                </span>
                <div
                  className="relative z-10 aspect-[9/17.5] w-[40%] min-w-[145px] -rotate-7 rounded-[22px] border-[5px] border-[#16181c] p-2.5 shadow-[0_22px_40px_rgba(8,25,48,0.45)] transition-transform duration-300 group-hover:scale-[1.03]"
                  style={{
                    background:
                      "linear-gradient(180deg, #1d64b8 0%, #5ca4e6 52%, #e6f2fc 100%)",
                  }}
                >
                  <div className="mx-auto mb-2.5 h-2 w-[38%] rounded-full bg-[#101216]" />
                  <div className="flex h-[calc(100%-18px)] flex-col justify-between text-white">
                    <span className="text-sm font-extrabold tracking-tight">Trava</span>
                    <div className="rounded-xl bg-white/20 p-2.5 backdrop-blur-md">
                      <strong className="block text-xs leading-[1.2]">
                        Savvy travelling starts here.
                      </strong>
                      <small className="text-[10px] opacity-85">Daily travel wellness</small>
                    </div>
                    <div className="rounded-full bg-[#0f294a] px-2.5 py-1.5 text-center text-[10px] font-semibold text-white">
                      Discover Formula →
                    </div>
                  </div>
                </div>
              </div>
            </ProjectCard>

            <ProjectCard projectKey="robert" onSelect={setSelectedProject}>
              <div
                className="relative grid aspect-[16/10.5] place-items-center overflow-hidden rounded-[18px] border border-white/10 p-5 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#f26422]/40 group-hover:shadow-[0_22px_48px_rgba(0,0,0,0.55)] group-focus-visible:-translate-y-1 group-focus-visible:border-[#f26422]/40"
                style={{
                  background:
                    "radial-gradient(circle at 50% 30%, #ffffff 0%, #d4dee6 60%, #1c242b 100%)",
                }}
              >
                <span className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 font-serif text-[clamp(2.8rem,6vw,4.8rem)] font-bold tracking-tight whitespace-nowrap text-[#142a42]/20">
                  Lawyer
                </span>
                <div
                  className="relative z-10 aspect-[16/10.5] w-[78%] rounded-[14px] border-[5px] border-[#16191d] px-3.5 py-3 shadow-[0_20px_38px_rgba(0,0,0,0.42)] transition-transform duration-300 group-hover:scale-[1.03]"
                  style={{
                    background:
                      "linear-gradient(135deg, #0d1b2a 0%, #1b2d42 60%, #0d1621 100%)",
                  }}
                >
                  <div className="flex h-full flex-col justify-between text-slate-50">
                    <div className="flex items-center justify-between text-[9px] tracking-[0.08em]">
                      <span>ROBERT LAW</span>
                      <span className="rounded-full bg-[#e2b857] px-2 py-0.5 font-bold text-[#0d1b2a]">
                        Free Consult
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2.5">
                      <div>
                        <small className="block text-[8px] tracking-[0.08em] text-[#e2b857]">
                          EXPERIENCE MATTERS
                        </small>
                        <strong className="text-[clamp(0.82rem,1.3vw,1.05rem)] leading-[1.15]">
                          Your Legal Solutions Partner
                        </strong>
                      </div>
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#e2b857] to-[#8b6a1d] text-xs font-extrabold text-[#0d1b2a]">
                        RL
                      </div>
                    </div>
                    <div className="flex gap-3.5 border-t border-white/15 pt-1.5 text-[9px] text-slate-50/75">
                      <span>18+ Yrs</span>
                      <span>98% Win</span>
                      <span>24/7 Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </ProjectCard>
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
