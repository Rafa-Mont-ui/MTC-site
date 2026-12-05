"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { formatNumber } from "@/lib/format";

/**
 * Orquestra as animações de uma página a partir de atributos data-*, para
 * que as seções continuem sendo Server Components:
 *
 *  - data-intro            entrada imediata (cabeçalho de páginas internas)
 *  - data-reveal           surge ao entrar na tela (em lote, escalonado)
 *  - data-split            título revelado linha a linha (SplitText)
 *  - data-count="5000"     contador numérico (data-prefix / data-suffix)
 *  - data-progress-line    linha que acompanha o scroll do container [data-progress]
 *  - data-spotlight        brilho que segue o ponteiro (CSS vars --mx/--my)
 *
 * Tudo é desligado quando o usuário prefere movimento reduzido; sem JS o
 * conteúdo aparece normalmente.
 */
export function MotionRoot({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;

        // Entrada de páginas internas (o hero da home tem coreografia própria)
        const intro = gsap.utils.toArray<HTMLElement>("[data-intro]", el).filter((n) => !n.closest(".hero"));
        if (intro.length) {
          gsap.set(intro, { animation: "none" });
          gsap.fromTo(intro, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, delay: 0.1 });
        }

        // Revelação em lote
        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]", el);
        gsap.set(reveals, { autoAlpha: 0, y: 32 });
        ScrollTrigger.batch(reveals, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, overwrite: true }),
        });

        // Títulos linha a linha
        gsap.utils.toArray<HTMLElement>("[data-split]", el).forEach((heading) => {
          SplitText.create(heading, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                stagger: 0.08,
                scrollTrigger: { trigger: heading, start: "top 85%", once: true },
              }),
          });
        });

        // Contadores
        gsap.utils.toArray<HTMLElement>("[data-count]", el).forEach((node) => {
          const to = Number(node.dataset.count);
          const prefix = node.dataset.prefix ?? "";
          const suffix = node.dataset.suffix ?? "";
          const counter = { v: 0 };
          const render = () => {
            node.textContent = `${prefix}${formatNumber(Math.round(counter.v))}${suffix}`;
          };
          render();
          gsap.to(counter, {
            v: to,
            duration: 2,
            ease: "power3.out",
            onUpdate: render,
            scrollTrigger: { trigger: node, start: "top 90%", once: true },
          });
        });

        // Linhas de progresso
        gsap.utils.toArray<HTMLElement>("[data-progress]", el).forEach((wrap) => {
          const line = wrap.querySelector<HTMLElement>("[data-progress-line]");
          if (!line) return;
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
            },
          );
        });
      });
    },
    { scope: root },
  );

  // Brilho que segue o ponteiro nos cartões (delegação de evento)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.("[data-spotlight]") as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
