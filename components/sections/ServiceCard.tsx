import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services";
import { ServiceIcon } from "@/components/ui/icons";

export function ServiceCard({ service, headingLevel = 3 }: { service: Service; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link
      href={`/servicos/${service.slug}`}
      data-spotlight
      className="spotlight group flex h-full min-h-[19rem] flex-col rounded-2xl border border-paper-300 bg-paper-50 p-7 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-copper-500/50 lg:p-8"
    >
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-xl bg-ink-900 text-copper-400 transition-colors duration-500 group-hover:bg-copper-500 group-hover:text-ink-950">
          <ServiceIcon name={service.icon} className="size-6" />
        </span>
        <span className="font-mono text-[0.7rem] tracking-wider text-steel-500">{service.code}</span>
      </div>
      <Heading className="mt-auto pt-10 font-display text-[1.3rem] leading-tight">{service.title}</Heading>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-steel-500">{service.short}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-copper-600">
        Ver detalhes
        <ArrowUpRight
          className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}
