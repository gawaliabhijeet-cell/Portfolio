import { useState } from "react";
import CtaButton from "./CtaButton";
import Reveal from "./Reveal";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Landing Page & Conversion Design",
    message: "",
  });
  const [status, setStatus] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail.includes("@") || !trimmedMessage) {
      setStatus("Please fill in your name, a valid email, and a brief note.");
      return;
    }

    setStatus(
      `Thanks, ${trimmedName}! Your inquiry has been received — expect a reply within 24h.`
    );
    setForm({
      name: "",
      email: "",
      service: "Landing Page & Conversion Design",
      message: "",
    });
  }

  return (
    <section id="contact" className="scroll-mt-21 py-16 sm:py-24">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] sm:w-[min(1180px,calc(100%-48px))]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-15">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#f7f3ef]/75">
              <span aria-hidden="true" className="text-[#ff7c3a]">
                ✦
              </span>
              Start a Project
            </p>
            <h2 className="mt-2 mb-4 font-display text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.04] text-white">
              Let’s build a site that turns attention into revenue
            </h2>
            <p className="mb-6 max-w-[44ch] text-[15px] text-[#f7f3ef]/72">
              Share a few details about your goals and timeline. You’ll get a tailored roadmap and response within 24 hours.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#f7f3ef]/75">
                Free Discovery Call
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#f7f3ef]/75">
                24h Turnaround
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#f7f3ef]/75">
                Worldwide Remote
              </span>
            </div>
          </Reveal>

          <Reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-4 rounded-[22px] border border-[#f26422]/35 bg-[#120905]/85 p-6 backdrop-blur-xl sm:p-8"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 100% 0%, rgba(235, 94, 30, 0.14), transparent 55%)",
              }}
            >
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[#f7f3ef]/75">
                    Your Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Mercer"
                    required
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#ff7c3a] focus:bg-white/[0.07]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[#f7f3ef]/75">
                    Email Address
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    required
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#ff7c3a] focus:bg-white/[0.07]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#f7f3ef]/75">
                  Project Type
                </span>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/12 bg-[#160b06] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-[#ff7c3a]"
                >
                  <option value="Landing Page & Conversion Design">
                    Landing Page &amp; Conversion Design
                  </option>
                  <option value="Full Portfolio / Brand Website">
                    Full Portfolio / Brand Website
                  </option>
                  <option value="Scroll Animation & Interactive UI">
                    Scroll Animation &amp; Interactive UI
                  </option>
                  <option value="UI/UX Redesign">UI/UX Redesign</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#f7f3ef]/75">
                  Project Brief
                </span>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your product, timeline, and goals..."
                  required
                  className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#ff7c3a] focus:bg-white/[0.07]"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3.5">
                <CtaButton type="submit" label="Send Inquiry" />
                {status && (
                  <p role="status" aria-live="polite" className="text-[13px] text-[#ffb895]">
                    {status}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
