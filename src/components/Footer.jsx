import { useState } from "react";
import CtaButton from "./CtaButton";

const EMAIL = "hello@abhijeetgawali.dev";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const CAPABILITIES = [
  "UI/UX Design Systems",
  "Conversion Landing Pages",
  "Scroll & Motion Engineering",
  "React & Full-Stack Builds",
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X / Twitter", href: "https://x.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#080402]/95 pt-16 pb-8 backdrop-blur-xl">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] sm:w-[min(1180px,calc(100%-48px))]">
        {/* Top CTA Lockup */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f26422]/35 bg-[#eb5e1e]/12 px-3 py-1 text-xs font-medium text-[#ffd3bd]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Available for New Projects
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6.5vw,5.2rem)] leading-[0.94] tracking-[-0.01em] text-white">
              Ready when you are.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CtaButton label="Start a Project" />
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#f7f3ef]/85 transition hover:border-[#f26422]/40 hover:bg-white/10 hover:text-white"
            >
              <span>{copied ? "Copied email!" : EMAIL}</span>
            </button>
          </div>
        </div>

        {/* Multi-Column Links */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="font-display text-3xl font-bold tracking-[0.04em] text-white"
            >
              ABHIJEETWEB
            </a>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[#f7f3ef]/65">
              Designing and engineering conversion-focused websites and fluid scroll experiences for ambitious founders and brands.
            </p>
          </div>

          <div>
            <h3 className="mb-3.5 text-xs font-semibold tracking-[0.08em] text-[#ff7c3a] uppercase">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-[#f7f3ef]/72">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3.5 text-xs font-semibold tracking-[0.08em] text-[#ff7c3a] uppercase">
              Capabilities
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-[#f7f3ef]/72">
              {CAPABILITIES.map((item) => (
                <li key={item}>
                  <a href="#services" className="transition hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3.5 text-xs font-semibold tracking-[0.08em] text-[#ff7c3a] uppercase">
              Connect
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-[#f7f3ef]/72">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <span>{social.label}</span>
                    <span aria-hidden="true" className="text-xs opacity-60">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#f7f3ef]/50">
          <p>© 2026 Abhijeet Gawali — ABHIJEETWEB. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>24h Response · Worldwide</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-medium text-[#f7f3ef]/75 transition hover:text-white"
            >
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
