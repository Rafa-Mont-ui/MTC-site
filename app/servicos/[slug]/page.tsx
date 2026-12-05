import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, Check, ChevronRight } from "lucide-react";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { FaqList, faqJsonLd } from "@/components/sections/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceIcon, WhatsAppIcon } from "@/components/ui/icons";
import { getService, services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";
import { pad2 } from "@/lib/format";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const url = `/servicos/${service.slug}`;
  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: url },
    openGraph: { title: `${service.title} | ${site.name}`, description: service.short, url },
  };
}

export default async function ServicePage({ params }: PageProps<"/servicos/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const related = [1, 2, 3].map((n) => services[(index + n) % services.length]);
  const url = `${site.url}/servicos/${service.slug}`;

  return (
    <MotionRoot>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.lead,
          url,
          serviceType: service.title,
          provider: { "@id": `${site.url}/#empresa` },
          areaServed: site.address.city,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: site.url },
            { "@type": "ListItem", position: 2, name: "Serviços", item: `${site.url}/servicos` },
            { "@type": "ListItem", position: 3, name: service.title, item: url },
          ],
        }}
      />
      {service.faq.length ? <JsonLd data={faqJsonLd(service.faq)} /> : null}

      {/* ---------- Cabeçalho */}
      <section
        aria-labelledby="servico-title"
        className="relative overflow-hidden bg-ink-900 pt-[calc(var(--header-h)+3.5rem)] pb-20 text-paper-50 lg:pb-28"
      >
        <div aria-hidden className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(ellipse_at_80%_20%,#000,transparent_70%)]" />
        <div aria-hidden className="absolute -top-32 -right-32 h-[34rem] w-[34rem] rounded-full bg-copper-500/15 blur-[120px]" />
        <div className="relative container-x">
          <nav aria-label="Trilha de navegação" data-intro>
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-steel-400">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="hover:text-paper-50">
                  Início
                </Link>
                <ChevronRight className="size-3.5" aria-hidden />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/servicos" className="hover:text-paper-50">
                  Serviços
                </Link>
                <ChevronRight className="size-3.5" aria-hidden />
              </li>
              <li aria-current="page" className="text-paper-50">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="mt-12 grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p data-intro className="eyebrow text-copper-400">
                {service.code} · Serviço
              </p>
              <h1 id="servico-title" data-intro className="mt-5 font-display text-display-lg">
                {service.title}
              </h1>
              <p data-intro className="mt-6 max-w-2xl text-lead text-steel-300">
                {service.lead}
              </p>
              <div data-intro className="mt-9 flex flex-wrap gap-3">
                <Link href="/#contato" className="btn btn-primary">
                  Solicitar orçamento
                  <ArrowRight className="arrow size-4" aria-hidden />
                </Link>
                <a
                  href={whatsappLink(`Olá! Gostaria de um orçamento de ${service.title.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-light"
                >
                  <WhatsAppIcon className="size-[1.1rem]" />
                  WhatsApp
                </a>
              </div>
            </div>

            <aside
              data-intro
              aria-label="Resumo do serviço"
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm lg:col-span-5 lg:p-9"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-2xl bg-copper-500 text-ink-950">
                  <ServiceIcon name={service.icon} className="size-7" />
                </span>
                <ul className="flex flex-wrap gap-2">
                  {service.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-steel-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="mt-8 divide-y divide-white/10 border-t border-white/10 text-sm">
                {[
                  ["Diagnóstico", "Em até 24 h úteis"],
                  ["Orçamento", "Com laudo e fotos"],
                  ["Garantia", "Por escrito"],
                  ["Logística", "Coleta e entrega"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-3.5">
                    <dt className="text-steel-400">{k}</dt>
                    <dd className="font-medium text-paper-50">{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------- Sinais + etapas */}
      <section className="section-y bg-paper-100" aria-labelledby="sinais-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              <p className="eyebrow text-copper-600">Quando chamar</p>
              <h2 id="sinais-title" data-split className="mt-5 font-display text-display-md">
                Sinais de que o seu equipamento precisa deste serviço
              </h2>
              <ul className="mt-8 space-y-3">
                {service.symptoms.map((s) => (
                  <li
                    key={s}
                    data-reveal
                    className="flex gap-3 rounded-xl border border-paper-300 bg-paper-50 p-4 leading-snug"
                  >
                    <AlertTriangle className="mt-0.5 size-5 shrink-0 text-copper-600" aria-hidden />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-copper-600">Como fazemos</p>
            <h2 data-split className="mt-5 font-display text-display-md">
              Etapas do serviço
            </h2>
            <ol data-progress className="relative mt-10">
              <div aria-hidden className="absolute top-3 bottom-3 left-[1.375rem] w-px bg-paper-300">
                <div data-progress-line className="h-full w-full origin-top bg-copper-500" />
              </div>
              {service.steps.map((step, i) => (
                <li key={step.title} data-reveal className="relative pb-12 pl-[4.5rem] last:pb-0">
                  <span className="absolute top-0 left-0 grid size-11 place-items-center rounded-full border border-paper-300 bg-paper-100 font-mono text-sm text-copper-600">
                    {pad2(i + 1)}
                  </span>
                  <h3 className="pt-1.5 font-display text-xl">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-steel-500">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Incluso + FAQ */}
      <section className="section-y bg-ink-900 text-paper-50" aria-labelledby="incluso-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-copper-400">Incluso</p>
            <h2 id="incluso-title" data-split className="mt-5 font-display text-display-md">
              O que você recebe
            </h2>
            <ul className="mt-8 space-y-4">
              {service.included.map((item) => (
                <li key={item} data-reveal className="flex gap-3 text-lg leading-snug">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-copper-500 text-ink-950">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {service.faq.length ? (
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-copper-400">Dúvidas</p>
              <h2 className="mt-5 mb-8 font-display text-display-md">Perguntas sobre {service.title.toLowerCase()}</h2>
              <FaqList items={service.faq} tone="dark" />
            </div>
          ) : null}
        </div>
      </section>

      {/* ---------- Relacionados + CTA */}
      <section className="section-y bg-paper-100" aria-labelledby="relacionados-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-copper-600">Outros serviços</p>
              <h2 id="relacionados-title" className="mt-5 font-display text-display-md">
                Também podemos ajudar com
              </h2>
            </div>
            <Link href="/servicos" className="btn btn-ghost-dark">
              Todos os serviços
              <ArrowRight className="arrow size-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug} data-reveal>
                <ServiceCard service={s} />
              </li>
            ))}
          </ul>

          <div
            data-reveal
            className="relative mt-20 overflow-hidden rounded-3xl bg-copper-500 px-7 py-12 text-ink-950 md:px-14 md:py-16"
          >
            <div aria-hidden className="absolute inset-0 bg-blueprint-light opacity-60" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-display-md">Motor parado? Fale com um técnico agora.</h2>
                <p className="mt-3 text-lg text-ink-900/80">
                  Envie a foto da placa e uma descrição do problema. Retornamos com a orientação e o próximo passo.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappLink(`Olá! Preciso de ajuda com ${service.title.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark"
                >
                  <WhatsAppIcon className="size-5" />
                  Chamar no WhatsApp
                </a>
                <a href={site.phone.href} className="btn btn-ghost-dark border-ink-900/30">
                  Ligar {site.phone.display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionRoot>
  );
}
