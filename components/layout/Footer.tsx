import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { services } from "@/lib/services";
import { fullAddress, nav, site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 pb-28 text-steel-300 lg:pb-0">
      <div className="container-x grid gap-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed">
            Rebobinagem, manutenção e recuperação de motores elétricos, com laudo técnico, ensaio em bancada e
            garantia por escrito.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-copper-400 hover:text-copper-300"
          >
            Pedir orçamento pelo WhatsApp →
          </a>
        </div>

        <nav aria-label="Serviços" className="lg:col-span-3">
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-steel-500">Serviços</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicos/${s.slug}`} className="transition-colors hover:text-paper-50">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Institucional" className="lg:col-span-2">
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-steel-500">Empresa</h2>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-paper-50">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#contato" className="transition-colors hover:text-paper-50">
                Contato
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-steel-500">Contato</h2>
          <address className="mt-5 space-y-3 not-italic">
            <a href={site.phone.href} className="block transition-colors hover:text-paper-50">
              {site.phone.display}
            </a>
            <a href={`mailto:${site.email}`} className="block transition-colors hover:text-paper-50">
              {site.email}
            </a>
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block leading-relaxed transition-colors hover:text-paper-50"
            >
              {fullAddress}
            </a>
          </address>
          <ul className="mt-5 space-y-1 text-sm text-steel-400">
            {site.hours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x flex flex-col gap-3 py-7 text-xs text-steel-500 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {site.name} · CNPJ {site.cnpj}
          </p>
          <p className="font-mono uppercase tracking-[0.14em]">Identidade visual provisória</p>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none container-x -mb-[0.18em] font-display text-[clamp(5rem,19vw,17rem)] leading-none text-white/[0.03] select-none"
      >
        {site.shortName}
      </p>
    </footer>
  );
}
