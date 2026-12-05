import { services } from "@/lib/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="section-y relative bg-paper-100">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[28rem] bg-blueprint-light [mask-image:linear-gradient(#000,transparent)]" />
      <div className="relative container-x">
        <SectionHeading
          id="servicos-title"
          eyebrow="Serviços"
          title="Do diagnóstico ao ensaio final, tudo na mesma oficina."
          lead="Motores de frações de cv a grande porte, de todas as marcas. Cada serviço tem uma página com sinais de falha, etapas do processo e o que está incluso."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.slug} data-reveal>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
