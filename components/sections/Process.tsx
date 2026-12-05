import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { processSteps } from "@/lib/content";
import { pad2 } from "@/lib/format";

export function Process() {
  return (
    <section
      id="processo"
      aria-labelledby="processo-title"
      className="section-y relative overflow-hidden bg-ink-900 text-paper-50"
    >
      <div aria-hidden className="absolute inset-0 bg-blueprint opacity-60 [mask-image:linear-gradient(90deg,#000,transparent_60%)]" />
      <div className="relative container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <p className="eyebrow text-copper-400">Como trabalhamos</p>
            <h2
              id="processo-title"
              data-split
              className="mt-5 font-display text-[clamp(2.1rem,3.5vw,3.4rem)] leading-[1.02]"
            >
              Transparência em cada etapa do reparo.
            </h2>
            <p className="mt-6 max-w-md text-lead text-steel-300">
              Você aprova o orçamento sabendo exatamente o que encontramos, o que vamos fazer e quando o motor volta
              para a sua operação.
            </p>
            <Link href="/#contato" className="btn btn-primary mt-9">
              Agendar coleta
              <ArrowRight className="arrow size-4" aria-hidden />
            </Link>
          </div>
        </div>

        <ol data-progress className="relative lg:col-span-6 lg:col-start-7">
          <div aria-hidden className="absolute top-3 bottom-3 left-[1.375rem] w-px bg-white/10">
            <div data-progress-line className="h-full w-full origin-top bg-gradient-to-b from-copper-400 to-copper-600" />
          </div>
          {processSteps.map((step, i) => (
            <li key={step.title} data-reveal className="relative pb-14 pl-[4.5rem] last:pb-0">
              <span className="absolute top-0 left-0 grid size-11 place-items-center rounded-full border border-white/15 bg-ink-900 font-mono text-sm text-copper-400">
                {pad2(i + 1)}
              </span>
              <h3 className="pt-1.5 font-display text-2xl">{step.title}</h3>
              <p className="mt-3 max-w-[34rem] leading-relaxed text-steel-300">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
