"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { anatomy } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { MotorCanvas } from "@/components/three/MotorCanvas";
import { initialMotorState } from "@/components/three/motor-state";
import { WhatsAppIcon } from "@/components/ui/icons";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [motor] = useState(initialMotorState);

  useGSAP(
    () => {
      const el = root.current!;
      const stage = el.querySelector<HTMLElement>(".hero-stage")!;
      const copy = el.querySelector<HTMLElement>("[data-hero-copy]")!;
      const hint = el.querySelector<HTMLElement>("[data-hero-hint]");
      const hud = el.querySelector<HTMLElement>(".anatomy-hud")!;
      const bar = el.querySelector<HTMLElement>("[data-hud-bar]")!;
      const steps = gsap.utils.toArray<HTMLElement>("[data-hud-step]", el);
      const items = gsap.utils.toArray<HTMLElement>(".anatomy-item", el);
      const title = el.querySelector<HTMLElement>("h1")!;

      // Com objeto de condições, o gsap.matchMedia só executa quando ao menos
      // uma é verdadeira — por isso isDesktop e isMobile são complementares.
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023.98px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduceMotion } = ctx.conditions as { isDesktop: boolean; reduceMotion: boolean };

          // Desktop: motor à direita do texto. Mobile: motor na faixa superior.
          motor.shiftX = isDesktop ? 0.21 : 0;
          motor.shiftY = isDesktop ? 0 : 0.3;
          motor.zoom = isDesktop ? 1 : 1.2;

          if (reduceMotion) {
            motor.spin = 0;
            motor.run = 0;
            return;
          }

          el.dataset.enhanced = "true";

          // ---- Entrada
          const intro = gsap.utils.toArray<HTMLElement>("[data-intro]", el);
          gsap.set(intro, { animation: "none" });
          SplitText.create(title, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              gsap.set(title, { autoAlpha: 1 });
              return gsap.from(self.lines, { yPercent: 115, duration: 1.25, stagger: 0.09, delay: 0.15 });
            },
          });
          gsap.fromTo(
            intro.filter((n) => n !== title),
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, delay: 0.5 },
          );

          // ---- Anatomia: seção fixada, o scroll desmonta o motor
          // onUpdate na timeline (não no ScrollTrigger): com scrub, a timeline
          // continua andando depois que o scroll para, e o HUD acompanha ela.
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            onUpdate: () => {
              const active = motor.focus < -0.5 ? -1 : Math.round(motor.focus);
              steps.forEach((s, i) => s.toggleAttribute("data-active", i === active));
            },
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${window.innerHeight * (isDesktop ? 4.4 : 3.6)}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          const show = (item: HTMLElement, at: number) =>
            tl.fromTo(item, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, at);
          const hide = (item: HTMLElement, at: number) =>
            tl.to(item, { autoAlpha: 0, y: -30, duration: 0.4, ease: "power2.in" }, at);

          tl.to(copy, { autoAlpha: 0, y: -50, duration: 0.8, ease: "power2.in" }, 0)
            .to(motor, { spin: 0, run: 0.2, field: 0, duration: 1 }, 0)
            .to(motor, { shiftX: isDesktop ? 0.12 : 0, shiftY: isDesktop ? 0 : 0.2, zoom: 1, duration: 1 }, 0.4)
            .fromTo(hud, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.6);
          if (hint) tl.to(hint, { autoAlpha: 0, duration: 0.3 }, 0);

          // 01 · carcaça e tampas
          tl.to(motor, { explode: 0.36, duration: 1.4, ease: "power1.inOut" }, 0.8)
            .to(motor, { focus: 0, duration: 0.5 }, 1.2);
          show(items[0], 1.6);
          hide(items[0], 3.2);
          // 02 · estator e bobinagem
          tl.to(motor, { focus: 1, explode: 0.5, duration: 0.8, ease: "power1.inOut" }, 3.2);
          show(items[1], 3.7);
          hide(items[1], 5.0);
          // 03 · rotor e eixo
          tl.to(motor, { focus: 2, duration: 0.6 }, 5.0).to(
            motor,
            { explode: 0.76, duration: 1.2, ease: "power1.inOut" },
            5.0,
          );
          show(items[2], 5.7);
          hide(items[2], 7.0);
          // 04 · rolamentos e ventilação
          tl.to(motor, { focus: 3, duration: 0.6 }, 7.0).to(
            motor,
            { explode: 1, duration: 1.2, ease: "power1.inOut" },
            7.0,
          );
          show(items[3], 7.7);
          tl.to({}, { duration: 1.3 }, 8.3);

          tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: tl.duration() }, 0);

          return () => {
            delete el.dataset.enhanced;
            steps.forEach((s) => s.removeAttribute("data-active"));
            Object.assign(motor, initialMotorState());
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="inicio" className="hero relative bg-ink-900 text-paper-50" aria-labelledby="hero-title">
      <div className="hero-stage relative">
        {/* Fundo: grade técnica + brilho de cobre */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-svh overflow-hidden">
          <div className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(ellipse_at_70%_45%,#000_10%,transparent_70%)]" />
          <div className="absolute top-[18%] right-[-8%] h-[72vmin] w-[72vmin] rounded-full bg-copper-500/15 blur-[120px]" />
          <div className="absolute bottom-[-20%] left-[-10%] h-[60vmin] w-[60vmin] rounded-full bg-volt-400/[0.06] blur-[120px]" />
        </div>

        <MotorCanvas state={motor} className="absolute inset-x-0 top-0 z-0 h-svh" />

        {/* Legibilidade do texto sobre o 3D */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-svh bg-gradient-to-t from-ink-900 via-ink-900/80 via-40% to-transparent to-62% lg:bg-gradient-to-r lg:from-ink-900/95 lg:via-ink-900/50 lg:via-40% lg:to-transparent lg:to-65%"
        />

        {/* Texto principal */}
        <div className="relative z-10 container-x flex h-svh flex-col justify-end pt-[calc(var(--header-h)+2rem)] pb-[6svh] sm:pb-[9svh] lg:justify-center-safe lg:pb-16 lg:tall:pb-28">
          <div data-hero-copy className="max-w-[40rem] lg:max-w-[46rem]">
            <p data-intro className="eyebrow text-copper-400 max-sm:text-[0.68rem] max-sm:tracking-[0.1em]">
              Oficina especializada em motores elétricos
            </p>
            <h1
              id="hero-title"
              data-intro
              className="mt-5 font-display text-display-xl max-sm:text-[2.3rem] max-sm:leading-[0.98] sm:mt-6 lg:max-w-[10.5em]"
            >
              Seu motor de volta à operação, <span className="text-copper-400">com laudo e garantia.</span>
            </h1>
            <p data-intro className="mt-5 max-w-[34rem] text-lead text-steel-300 max-sm:text-[0.98rem] sm:mt-6">
              Rebobinagem, manutenção e recuperação de motores monofásicos, trifásicos e de corrente contínua, com
              diagnóstico em até 24 horas e ensaio em bancada antes da entrega.
            </p>
            <div data-intro className="mt-7 flex flex-wrap gap-3 sm:mt-8">
              <Link href="/#contato" className="btn btn-primary">
                Solicitar orçamento
                <ArrowRight className="arrow size-4" aria-hidden />
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                <WhatsAppIcon className="size-[1.1rem]" />
                Falar no WhatsApp
              </a>
            </div>
            <ul
              data-intro
              className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-steel-400 sm:mt-8"
            >
              {["Laudo com fotos", "Garantia por escrito", "Coleta e entrega"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden className="size-1.5 rounded-full bg-copper-500" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          data-hero-hint
          data-intro
          aria-hidden
          className="pointer-events-none absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-steel-400 lg:tall:flex"
        >
          Role para ver o motor por dentro
          <span className="relative block h-10 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-hint_1.8s_var(--ease-out-expo)_infinite] bg-copper-400" />
          </span>
        </div>

        {/* HUD da anatomia (visível só no modo fixado) */}
        <div
          aria-hidden
          className="anatomy-hud pointer-events-none invisible absolute inset-x-0 top-[calc(var(--header-h)+1.25rem)] z-20 hidden opacity-0"
        >
          <div className="absolute inset-x-0 -top-40 -bottom-24 -z-10 bg-gradient-to-b from-ink-900 via-ink-900/85 to-transparent" />
          <div className="container-x flex flex-col gap-4">
            <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel-400">
              <span>Anatomia do motor</span>
              <span className="hidden sm:inline">Role para desmontar</span>
            </div>
            <div className="relative h-px bg-white/10">
              <div data-hud-bar className="absolute inset-0 origin-left bg-copper-500" />
            </div>
            <ol className="grid grid-cols-4 gap-3">
              {anatomy.map((a) => (
                <li
                  key={a.code}
                  data-hud-step
                  className="font-mono text-[0.68rem] tracking-wide text-steel-500 transition-colors duration-300 data-active:text-copper-400"
                >
                  {a.code}
                  <span className="hidden md:inline"> · {a.part}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Etapas da anatomia — lista comum sem JS; painéis sobrepostos no modo fixado */}
        <div className="anatomy relative z-10 bg-ink-900 section-y">
          <div className="anatomy-container container-x">
            <div className="anatomy-heading mb-12 max-w-2xl">
              <p className="eyebrow text-copper-400">Anatomia do motor</p>
              <h2 className="mt-5 font-display text-display-md">Onde atuamos dentro do seu motor</h2>
            </div>
            <ol className="anatomy-list grid gap-5 md:grid-cols-2">
              {anatomy.map((a) => (
                <li
                  key={a.code}
                  className="anatomy-item rounded-2xl border border-white/10 bg-ink-850/85 p-6 backdrop-blur-md md:p-7"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-steel-400">
                    <span className="text-copper-400">{a.code} / 04</span>
                    <span className="uppercase tracking-[0.14em]">{a.service}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl">{a.part}</h3>
                  <p className="mt-3 leading-relaxed text-steel-300">{a.text}</p>
                  <Link
                    href={a.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-copper-400 hover:text-copper-300"
                  >
                    Conhecer o serviço <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
