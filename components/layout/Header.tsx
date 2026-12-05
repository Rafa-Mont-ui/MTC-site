"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { nav, site, whatsappLink } from "@/lib/site";
import { getLenis } from "@/lib/lenis-store";
import { pad2 } from "@/lib/format";

export function Header() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setSolid(y > 24);
      if (Math.abs(y - lastY) < 6) return;
      const focusInside = header.current?.contains(document.activeElement) ?? false;
      setHidden(y > lastY && y > 520 && !focusInside);
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Fecha o menu ao trocar de página
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      document.documentElement.style.removeProperty("overflow");
      getLenis()?.start();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const openMenu = () => {
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    dialog.current?.showModal();
  };
  const closeMenu = () => dialog.current?.close();

  return (
    <>
      <header
        ref={header}
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,border-color] duration-500 ease-[var(--ease-out-expo)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "border-white/10 bg-ink-900/92 backdrop-blur-xl" : "border-transparent bg-transparent"}`}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="shrink-0 rounded-md">
            <Logo />
            <span className="sr-only"> — página inicial</span>
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-full px-4 py-2 text-[0.92rem] text-steel-200 transition-colors hover:bg-white/5 hover:text-paper-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phone.href}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-steel-200 transition-colors hover:text-paper-50 xl:inline-flex"
            >
              <Phone className="size-4 text-copper-400" aria-hidden />
              {site.phone.display}
            </a>
            <Link href="/#contato" className="btn btn-primary hidden min-h-11 px-5 text-sm sm:inline-flex">
              Orçamento
              <ArrowRight className="arrow size-4" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-paper-50 transition-colors hover:bg-white/10 lg:hidden"
            >
              <Menu className="size-5" aria-hidden />
              <span className="sr-only">Abrir menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) closeMenu();
        }}
        className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-ink-900 p-0 text-paper-50 backdrop:bg-ink-950/70"
      >
        <div className="container-x flex h-full flex-col">
          <div className="flex h-[var(--header-h)] items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={closeMenu}
              className="grid size-11 place-items-center rounded-full border border-white/15"
            >
              <X className="size-5" aria-hidden />
              <span className="sr-only">Fechar menu</span>
            </button>
          </div>
          <nav aria-label="Menu móvel" className="mt-8 flex-1 overflow-y-auto">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {[...nav, { label: "Contato", href: "/#contato" }].map((item, i) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-baseline gap-4 py-5 font-display text-3xl">
                    <span className="font-mono text-xs text-copper-400">{pad2(i + 1)}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-3 py-8">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whats">
              <WhatsAppIcon className="size-5" />
              Falar no WhatsApp
            </a>
            <a href={site.phone.href} className="btn btn-ghost-light">
              <Phone className="size-4" aria-hidden />
              Ligar {site.phone.display}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
