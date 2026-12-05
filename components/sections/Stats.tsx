import { stats } from "@/lib/content";
import { formatNumber } from "@/lib/format";

export function Stats() {
  return (
    <section aria-label="A oficina em números" className="border-y border-white/5 bg-ink-950 text-paper-50">
      <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            data-reveal
            className={`flex flex-col-reverse gap-3 py-12 lg:py-16 ${i % 2 === 1 ? "pl-6 border-l border-white/10" : "pr-6"} ${
              i > 1 ? "border-t border-white/10 lg:border-t-0" : ""
            } ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""}`}
          >
            <dt className="text-sm leading-snug text-steel-400">{s.label}</dt>
            <dd
              className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-none text-copper-400 tabular-nums"
              data-count={s.value}
              data-prefix={s.prefix}
              data-suffix={s.suffix}
            >
              {s.prefix}
              {formatNumber(s.value)}
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
