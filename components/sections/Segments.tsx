import { segments } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GenericIcon } from "@/components/ui/icons";
import { pad2 } from "@/lib/format";

export function Segments() {
  return (
    <section id="segmentos" aria-labelledby="segmentos-title" className="section-y bg-paper-100">
      <div className="container-x">
        <SectionHeading
          id="segmentos-title"
          eyebrow="Segmentos atendidos"
          title="Onde tem motor parado, tem prejuízo."
          lead="Atendemos da indústria ao condomínio, com prioridade para equipamentos que param a produção ou o abastecimento."
        />
        <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {segments.map((s, i) => (
            <li key={s.title} data-reveal className="border-t border-paper-300 pt-8 pb-10">
              <div className="flex items-center justify-between">
                <GenericIcon name={s.icon} className="size-7 text-copper-600" />
                <span className="font-mono text-xs text-steel-400">{pad2(i + 1)}</span>
              </div>
              <h3 className="mt-6 font-display text-xl">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-steel-500">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
