"use client";

import { useEffect, useRef, useState } from "react";
import type { MotorState } from "./motor-state";

/**
 * Carrega o Three.js sob demanda (fora do bundle inicial) e mostra um
 * desenho técnico em SVG enquanto isso — que também serve de fallback
 * quando o navegador não oferece WebGL.
 */
export function MotorCanvas({ state, className = "" }: { state: MotorState; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let api: { dispose(): void } | null = null;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("./motor-scene")
      .then(({ createMotorScene }) => {
        if (cancelled) return;
        try {
          api = createMotorScene(el, state, {
            reducedMotion,
            onReady: () => {
              if (!cancelled) setReady(true);
            },
          });
        } catch (error) {
          console.warn("[MotorCanvas] WebGL indisponível; mantendo a ilustração estática.", error);
        }
      })
      .catch((error) => console.warn("[MotorCanvas] Falha ao carregar a cena 3D.", error));

    return () => {
      cancelled = true;
      api?.dispose();
      api = null;
    };
  }, [state]);

  return (
    <div className={className} aria-hidden="true">
      <div
        className={`absolute inset-0 flex items-start justify-center pt-[16svh] transition-opacity duration-700 lg:items-center lg:justify-end lg:pt-0 lg:pr-[7vw] ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <MotorBlueprint className="w-[min(88vw,560px)] text-steel-500" />
      </div>
      <div
        ref={host}
        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

/** Vista lateral técnica do motor (pôster / fallback). */
function MotorBlueprint({ className = "" }: { className?: string }) {
  const fins = Array.from({ length: 11 }, (_, i) => 84 + i * 12.5);
  return (
    <svg viewBox="0 0 520 300" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="215" y="40" width="70" height="30" rx="3" />
      <rect x="130" y="70" width="240" height="150" rx="10" />
      {fins.map((y) => (
        <line key={y} x1="138" x2="362" y1={y} y2={y} opacity="0.55" />
      ))}
      <path d="M370 78c18 6 30 22 30 40v54c0 18-12 34-30 40" />
      <path d="M130 78c-8 2-14 6-14 12v110c0 6 6 10 14 12" opacity="0.7" />
      <rect x="72" y="80" width="46" height="130" rx="8" />
      {[84, 94, 104].map((x) => (
        <line key={x} x1={x} x2={x} y1="92" y2="198" opacity="0.5" />
      ))}
      <rect x="400" y="137" width="92" height="16" rx="2" />
      <line x1="440" x2="482" y1="137" y2="137" strokeWidth="3" />
      <rect x="150" y="220" width="60" height="14" />
      <rect x="290" y="220" width="60" height="14" />
      <line x1="40" x2="500" y1="234" y2="234" opacity="0.5" />
      <line
        x1="50"
        x2="508"
        y1="145"
        y2="145"
        stroke="var(--color-copper-500)"
        strokeDasharray="14 5 3 5"
        opacity="0.9"
      />
      <g opacity="0.6">
        <line x1="72" x2="492" y1="262" y2="262" />
        <line x1="72" x2="72" y1="254" y2="270" />
        <line x1="492" x2="492" y1="254" y2="270" />
      </g>
    </svg>
  );
}
