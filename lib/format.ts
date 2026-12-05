/** Separador de milhar no padrão brasileiro, sem depender do ICU do servidor. */
export function formatNumber(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
