import { useEffect } from "react";
import CtaButton from "./CtaButton";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 grid place-items-center p-5"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#060302]/80 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-[520px] rounded-[22px] border border-[#f26422]/35 bg-[#140a05] p-7 shadow-[0_28px_64px_rgba(0,0,0,0.65)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4.5 right-4.5 grid h-8.5 w-8.5 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
        >
          ✕
        </button>

        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#f7f3ef]/75">
          {project.tag}
        </span>
        <h3
          id="project-modal-title"
          className="mt-3 mb-2 font-display text-3xl text-white"
        >
          {project.title}
        </h3>
        <p className="mb-4 text-sm text-[#f7f3ef]/75">{project.desc}</p>

        <ul className="mb-6 flex flex-col gap-2">
          {project.highlights.map((item) => (
            <li key={item} className="text-[13px] text-[#fff5ec]/90">
              <span aria-hidden="true" className="mr-1.5 text-[#ff7c3a]">
                ✦
              </span>
              {item}
            </li>
          ))}
        </ul>

        <CtaButton label="Build Something Similar" onClick={onClose} />
      </div>
    </div>
  );
}
