import { Plus } from "lucide-react";
import { faq } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/JsonLd";

export function FaqList({ items, tone = "light" }: { items: { q: string; a: string }[]; tone?: "light" | "dark" }) {
  const border = tone === "light" ? "border-paper-300" : "border-white/10";
  const answer = tone === "light" ? "text-steel-500" : "text-steel-300";
  return (
    <div className={`border-t ${border}`}>
      {items.map((item) => (
        <details key={item.q} data-reveal className={`faq-item group border-b ${border}`}>
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-left">
            <span className="font-display text-lg leading-snug md:text-xl">{item.q}</span>
            <span
              className={`faq-icon mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border ${border} text-copper-500`}
            >
              <Plus className="size-4" aria-hidden />
            </span>
          </summary>
          <p className={`max-w-[46rem] pr-12 pb-7 leading-relaxed ${answer}`}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-paper-100">
      <JsonLd data={faqJsonLd(faq)} />
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-copper-600">Dúvidas frequentes</p>
          <h2 id="faq-title" data-split className="mt-5 font-display text-display-lg">
            Antes de mandar o seu motor.
          </h2>
          <p className="mt-6 text-lead text-steel-500">Não achou a sua dúvida? Fale direto com um técnico.</p>
          <a
            href={whatsappLink("Olá! Tenho uma dúvida sobre o conserto de um motor.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark mt-8"
          >
            <WhatsAppIcon className="size-[1.1rem]" />
            Perguntar no WhatsApp
          </a>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={faq} />
        </div>
      </div>
    </section>
  );
}
