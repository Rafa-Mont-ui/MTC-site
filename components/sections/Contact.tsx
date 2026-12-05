import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const items = [
    {
      icon: <Phone className="size-5" aria-hidden />,
      label: "Telefone",
      value: site.phone.display,
      href: site.phone.href,
    },
    {
      icon: <WhatsAppIcon className="size-5" />,
      label: "WhatsApp",
      value: site.whatsapp.display,
      href: whatsappLink(),
      external: true,
    },
    { icon: <Mail className="size-5" aria-hidden />, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    {
      icon: <MapPin className="size-5" aria-hidden />,
      label: "Oficina",
      value: fullAddress,
      href: site.address.mapsUrl,
      external: true,
    },
  ];

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="section-y relative overflow-hidden bg-ink-900 text-paper-50"
    >
      <div aria-hidden className="absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-copper-500/10 blur-[120px]" />
      <div className="relative container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-copper-400">Orçamento</p>
          <h2 id="contato-title" data-split className="mt-5 font-display text-display-lg">
            Conte o que aconteceu com o seu motor.
          </h2>
          <p className="mt-6 max-w-md text-lead text-steel-300">
            Mande os dados da placa e uma descrição do problema. Para equipamento parado, ligue direto: atendimento
            emergencial com prioridade.
          </p>

          <ul className="mt-12 space-y-7">
            {items.map((item) => (
              <li key={item.label} data-reveal>
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-start gap-4"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-copper-400 transition-colors group-hover:border-copper-500 group-hover:bg-copper-500 group-hover:text-ink-950">
                    {item.icon}
                  </span>
                  <span>
                    <span className="block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-steel-400">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-lg text-paper-50 group-hover:text-copper-300">{item.value}</span>
                  </span>
                </a>
              </li>
            ))}
            <li data-reveal className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-copper-400">
                <Clock className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-steel-400">
                  Horário
                </span>
                {site.hours.map((h) => (
                  <span key={h.days} className="mt-1 block text-lg">
                    {h.days}: <span className="text-steel-300">{h.time}</span>
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div data-reveal className="rounded-3xl bg-paper-50 p-6 text-ink-900 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.6)] sm:p-10">
            <h3 className="font-display text-2xl">Solicitar orçamento</h3>
            <p className="mt-2 mb-8 text-steel-500">Campos com * são obrigatórios. Resposta em horário comercial.</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
