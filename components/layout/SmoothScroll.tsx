"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToElement, setLenis } from "@/lib/lenis-store";

/**
 * Scroll suave com Lenis, sincronizado ao ticker do GSAP para que o
 * ScrollTrigger e o modelo 3D andem no mesmo quadro. Desligado quando o
 * usuário pede movimento reduzido.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      stopInertiaOnNavigate: true,
    });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Âncoras na mesma página: o Lenis rola com compensação do cabeçalho.
    // Captura no document para agir antes do <Link> do Next, que ignora
    // cliques com defaultPrevented. Sem stopPropagation, para que outros
    // ouvintes (ex.: fechar o menu mobile) continuem recebendo o clique.
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      window.history.replaceState(window.history.state, "", url.hash);
      // Próximo quadro: dá tempo do menu mobile fechar e liberar o scroll
      requestAnimationFrame(() => {
        scrollToElement(target);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Após trocar de rota, recalcula gatilhos e respeita o #hash da URL.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const hash = window.location.hash;
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) scrollToElement(el, true);
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
