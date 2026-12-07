import { useEffect, useState } from "react";
import CtaButton from "./CtaButton";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onResize = () => {
      if (window.innerWidth > 960) setMobileOpen(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-30 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#0c0603]/65 py-3 backdrop-blur-md"
          : "py-4.5"
      }`}
    >
      <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] items-center justify-between gap-4 sm:w-[min(1180px,calc(100%-48px))]">
        <a
          href="#top"
          aria-label="ABHIJEETWEB Home"
          className="font-display text-2xl font-bold tracking-[0.04em] text-white"
        >
          ABHIJEETWEB
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/15 bg-[#120905]/60 p-1 backdrop-blur-xl lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-white font-semibold text-[#120804]"
                    : "text-[#f7f3ef]/72 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <CtaButton className="hidden lg:inline-flex" />

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#120905]/70 lg:hidden"
          >
            <span
              className={`h-0.5 w-4 bg-white transition-transform duration-200 ${
                mobileOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-white transition-transform duration-200 ${
                mobileOpen ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2.5 flex w-[min(1180px,calc(100%-32px))] flex-col gap-2 rounded-2xl border border-white/10 bg-[#100804]/95 p-4 backdrop-blur-xl lg:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-[15px] text-[#f7f3ef]/80 transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <CtaButton
            onClick={() => setMobileOpen(false)}
            className="mt-1.5 justify-center"
          />
        </div>
      )}
    </header>
  );
}
