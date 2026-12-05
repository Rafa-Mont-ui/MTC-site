import type Lenis from "lenis";

/** Instância única do Lenis, compartilhada entre componentes cliente. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

/**
 * Rola até um elemento usando o Lenis quando disponível, ou rolagem nativa.
 * A compensação do cabeçalho vem do `scroll-margin-top` definido no CSS,
 * que tanto o Lenis quanto o scrollIntoView respeitam.
 */
export function scrollToElement(el: HTMLElement, immediate = false) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el, { immediate });
  } else {
    el.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
  }
}
