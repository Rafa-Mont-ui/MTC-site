import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Rebobinagem, manutenção preventiva e preditiva, recuperação mecânica, balanceamento dinâmico, motores CC, bombas, fabricação de bobinas e painéis.",
  alternates: { canonical: "/servicos" },
};

export default function ServicesIndex() {
  return (
    <MotionRoot>
      <section
        aria-labelledby="servicos-index-title"
        className="relative overflow-hidden bg-ink-900 pt-[calc(var(--header-h)+3.5rem)] pb-20 text-paper-50"
      >
        <div aria-hidden className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(ellipse_at_80%_20%,#000,transparent_70%)]" />
        <div className="relative container-x">
          <nav aria-label="Trilha de navegação" data-intro>
            <ol className="flex items-center gap-1.5 font-mono text-xs text-steel-400">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="hover:text-paper-50">
                  Início
                </Link>
                <ChevronRight className="size-3.5" aria-hidden />
              </li>
              <li aria-current="page" className="text-paper-50">
                Serviços
              </li>
            </ol>
          </nav>
          <p data-intro className="eyebrow mt-12 text-copper-400">
            Serviços
          </p>
          <h1 id="servicos-index-title" data-intro className="mt-5 max-w-4xl font-display text-display-lg">
            Tudo o que o seu motor precisa, na mesma oficina.
          </h1>
          <p data-intro className="mt-6 max-w-2xl text-lead text-steel-300">
            Escolha o serviço para ver os sinais de falha, as etapas do processo e o que está incluso.
          </p>
        </div>
      </section>
      <section className="section-y bg-paper-100">
        <div className="container-x">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug} data-reveal>
                <ServiceCard service={s} headingLevel={2} />
              </li>
            ))}
          </ul>
          <div className="mt-16 flex justify-center">
            <Link href="/#contato" className="btn btn-dark">
              Não sabe qual serviço? Peça um diagnóstico
              <ArrowRight className="arrow size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </MotionRoot>
  );
}
