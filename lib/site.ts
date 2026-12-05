/**
 * Configuração central da marca e dos dados de contato.
 *
 * ⚠️ IDENTIDADE PROVISÓRIA: todos os valores marcados com `PLACEHOLDER`
 * precisam ser substituídos pelos dados reais da empresa antes de publicar.
 */

export const site = {
  name: "MTC Eletromecânica",
  shortName: "MTC",
  descriptor: "Eletromecânica",
  tagline: "Motores elétricos de volta à operação",
  description:
    "Rebobinagem, manutenção preventiva e recuperação de motores elétricos monofásicos, trifásicos e CC. Laudo técnico com fotos, ensaio em bancada e garantia por escrito.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "pt_BR",

  // PLACEHOLDER — telefones e WhatsApp
  phone: { display: "(00) 0000-0000", href: "tel:+550000000000" },
  whatsapp: { display: "(00) 00000-0000", number: "5500000000000" },
  // PLACEHOLDER — e-mail
  email: "contato@seudominio.com.br",
  // PLACEHOLDER — endereço
  address: {
    street: "Rua Exemplo, 123",
    district: "Distrito Industrial",
    city: "Sua Cidade",
    state: "UF",
    zip: "00000-000",
    mapsUrl: "https://www.google.com/maps",
  },
  hours: [
    { days: "Segunda a sexta", time: "7h30 às 18h00" },
    { days: "Sábado", time: "8h00 às 12h00" },
  ],
  // PLACEHOLDER — CNPJ
  cnpj: "00.000.000/0001-00",
  social: {
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export const nav = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Como trabalhamos", href: "/#processo" },
  { label: "Segmentos", href: "/#segmentos" },
  { label: "Diferenciais", href: "/#diferenciais" },
  { label: "Dúvidas", href: "/#faq" },
] as const;

export function whatsappLink(message?: string) {
  const text = message ?? "Olá! Vim pelo site e gostaria de um orçamento.";
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

export const fullAddress = `${site.address.street} — ${site.address.district}, ${site.address.city}/${site.address.state}`;
