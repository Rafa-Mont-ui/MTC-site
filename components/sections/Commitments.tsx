import { commitments, brands } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GenericIcon } from "@/components/ui/icons";
import { Marquee } from "./Marquee";

export function Commitments() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-title"
      className="relative overflow-hidden bg-ink-850 pt-[var(--section-y)] text-paper-50"
    >
      <div aria-hidden className="absolute top-0 left-1/2 h-px w-[min(90%,1100px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-copper-500/60 to-transparent" />
      <div className="container-x">
        <SectionHeading
          id="diferenciais-title"
          tone="dark"
          eyebrow="Diferenciais"
          title="O que você recebe além do motor consertado."
          lead="Compromissos que deixam claro o que foi feito no seu equipamento, quanto custa e até quando está garantido."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {commitments.map((c) => (
            <li
              key={c.title}
              data-reveal
              data-spotlight
              className="spotlight rounded-2xl border border-white/10 bg-white/[0.02] p-7 lg:p-8"
            >
              <span className="grid size-12 place-items-center rounded-full border border-copper-500/40 text-copper-400">
                <GenericIcon name={c.icon} className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-xl">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-steel-300">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-[var(--section-y)] border-t border-white/10 py-10">
        <p className="container-x mb-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-steel-400">
          Atendemos motores de todas as marcas, entre elas:
        </p>
        <Marquee
          items={brands}
          label="Marcas atendidas"
          duration="60s"
          itemClassName="font-display text-[clamp(1.5rem,3vw,2.5rem)] text-steel-300"
        />
      </div>
    </section>
  );
}
