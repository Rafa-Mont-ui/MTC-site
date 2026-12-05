import { site } from "@/lib/site";

/**
 * Símbolo provisório: anel de estator com ranhuras internas (o motor) e uma
 * senoide em cobre (a corrente alternada que o faz girar).
 */
export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  const slots = Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12);
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
    >
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" />
      {slots.map((a, i) => (
        <line
          key={i}
          x1={(24 + Math.cos(a) * 13.2).toFixed(2)}
          y1={(24 + Math.sin(a) * 13.2).toFixed(2)}
          x2={(24 + Math.cos(a) * 16.6).toFixed(2)}
          y2={(24 + Math.sin(a) * 16.6).toFixed(2)}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
      ))}
      <path
        d="M13 24c2.75-7.5 8.25-7.5 11 0s8.25 7.5 11 0"
        stroke="var(--color-copper-500)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const color = tone === "light" ? "text-paper-50" : "text-ink-900";
  const sub = tone === "light" ? "text-steel-300" : "text-steel-500";
  return (
    <span className={`inline-flex items-center gap-3 ${color} ${className}`}>
      <LogoMark className="size-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] tracking-[-0.03em]">{site.shortName}</span>
        <span className={`mt-1 font-mono text-[0.6rem] uppercase tracking-[0.22em] ${sub}`}>
          {site.descriptor}
        </span>
      </span>
    </span>
  );
}
