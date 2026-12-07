export default function CtaButton({
  href = "#contact",
  label = "Start a Project",
  onClick,
  type,
  className = "",
}) {
  const baseClasses =
    "group inline-flex items-center gap-3 rounded-full border border-orange-300/40 bg-gradient-to-br from-[#ff7c3a] to-[#d4490f] py-1.5 pr-1.5 pl-4.5 text-[13px] font-semibold text-white shadow-[0_8px_26px_rgba(235,94,30,0.34)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_12px_32px_rgba(235,94,30,0.5)] cursor-pointer";

  const icon = (
    <span
      aria-hidden="true"
      className="grid h-[26px] w-[26px] place-items-center rounded-full bg-white text-[#0c0603] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-3.5 w-3.5"
      >
        <path
          d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );

  if (type) {
    return (
      <button type={type} onClick={onClick} className={`${baseClasses} ${className}`}>
        <span>{label}</span>
        {icon}
      </button>
    );
  }

  return (
    <a href={href} onClick={onClick} className={`${baseClasses} ${className}`}>
      <span>{label}</span>
      {icon}
    </a>
  );
}
