"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Mobile: barra fixa com "Ligar" e "WhatsApp" (os dois canais que mais
 * convertem nesse segmento). Desktop: botão flutuante de WhatsApp.
 * Aparecem depois que o usuário passa da primeira dobra.
 */
export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > window.innerHeight * 0.8);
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

  const state = visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0";

  return (
    <>
      <div
        aria-hidden={!visible || undefined}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-900/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-[translate,opacity] duration-500 ease-[var(--ease-out-expo)] lg:hidden ${state}`}
      >
        <div className="grid grid-cols-2 gap-3">
          <a href={site.phone.href} className="btn btn-ghost-light min-h-12 text-sm" tabIndex={visible ? 0 : -1}>
            <Phone className="size-4" aria-hidden />
            Ligar
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whats min-h-12 text-sm"
            tabIndex={visible ? 0 : -1}
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
        </div>
      </div>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible || undefined}
        className={`group fixed right-6 bottom-6 z-40 hidden size-14 place-items-center rounded-full bg-whats-600 text-white shadow-[0_18px_40px_-12px_rgb(24_138_69/0.7)] transition-[translate,opacity,background-color] duration-500 ease-[var(--ease-out-expo)] hover:bg-whats-500 lg:grid ${state}`}
      >
        <WhatsAppIcon className="size-7" />
        <span className="sr-only">Falar no WhatsApp</span>
        <span
          aria-hidden
          className="pointer-events-none absolute right-full mr-3 rounded-full bg-ink-900 px-4 py-2 text-sm font-medium whitespace-nowrap text-paper-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          Fale com um técnico
        </span>
      </a>
    </>
  );
}
