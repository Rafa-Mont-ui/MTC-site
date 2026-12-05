import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-ink-900 pt-[var(--header-h)] text-paper-50">
      <div aria-hidden className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
      <div className="relative container-x py-24 text-center">
        <LogoMark className="mx-auto size-16 text-steel-500" />
        <p className="mt-8 font-mono text-sm tracking-[0.2em] text-copper-400">ERRO 404</p>
        <h1 className="mt-4 font-display text-display-lg">Esta página saiu de operação.</h1>
        <p className="mx-auto mt-5 max-w-lg text-lead text-steel-300">
          O endereço pode ter mudado. Volte para o início ou veja todos os serviços.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Ir para o início
            <ArrowRight className="arrow size-4" aria-hidden />
          </Link>
          <Link href="/servicos" className="btn btn-ghost-light">
            Ver serviços
          </Link>
        </div>
      </div>
    </section>
  );
}
