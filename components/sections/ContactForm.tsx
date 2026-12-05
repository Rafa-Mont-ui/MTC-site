"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";

type Errors = Partial<Record<"nome" | "telefone" | "email" | "equipamento" | "mensagem", string>>;

const equipamentos = [
  "Motor trifásico",
  "Motor monofásico",
  "Motor CC / servomotor",
  "Motobomba / bomba",
  "Gerador",
  "Painel / acionamento",
  "Bobina",
  "Outro",
];

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const nome = String(data.get("nome") ?? "").trim();
  const telefone = String(data.get("telefone") ?? "").replace(/\D/g, "");
  const email = String(data.get("email") ?? "").trim();
  const equipamento = String(data.get("equipamento") ?? "");
  const mensagem = String(data.get("mensagem") ?? "").trim();
  if (nome.length < 2) errors.nome = "Informe seu nome.";
  if (telefone.length < 10) errors.telefone = "Informe um telefone com DDD.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Confira o e-mail informado.";
  if (!equipamento) errors.equipamento = "Selecione o tipo de equipamento.";
  if (mensagem.length < 10) errors.mensagem = "Descreva o problema em poucas palavras.";
  return errors;
}

function buildMessage(data: FormData) {
  const line = (label: string, key: string) => {
    const v = String(data.get(key) ?? "").trim();
    return v ? `*${label}:* ${v}` : null;
  };
  return [
    "Olá! Gostaria de um orçamento (enviado pelo site).",
    "",
    line("Nome", "nome"),
    line("Empresa", "empresa"),
    line("Telefone", "telefone"),
    line("E-mail", "email"),
    line("Equipamento", "equipamento"),
    line("Potência", "potencia"),
    `*Urgência:* ${data.get("urgencia") === "urgente" ? "Urgente — equipamento parado" : "Normal"}`,
    data.get("coleta") ? "*Preciso de coleta*" : null,
    "",
    line("Problema", "mensagem"),
  ]
    .filter((l) => l !== null)
    .join("\n");
}

const field =
  "block w-full rounded-xl border border-paper-300 bg-white px-4 text-[0.975rem] text-ink-900 placeholder:text-steel-400 transition-[border-color,box-shadow] duration-200 outline-none focus:border-copper-500 focus:ring-4 focus:ring-copper-500/15 aria-invalid:border-red-600 aria-invalid:ring-red-600/10";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      setSentLink(null);
      return;
    }
    const link = whatsappLink(buildMessage(data));
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  const err = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${key}-erro`} className="mt-2 text-sm text-red-700">
        {errors[key]}
      </p>
    ) : null;
  const a11y = (key: keyof Errors) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-erro` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-describedby="form-nota">
      <div>
        <label htmlFor="nome" className="mb-2 block text-sm font-medium">
          Nome <span className="text-copper-600">*</span>
        </label>
        <input id="nome" name="nome" autoComplete="name" required className={`${field} h-12`} {...a11y("nome")} />
        {err("nome")}
      </div>
      <div>
        <label htmlFor="empresa" className="mb-2 block text-sm font-medium">
          Empresa
        </label>
        <input id="empresa" name="empresa" autoComplete="organization" className={`${field} h-12`} />
      </div>
      <div>
        <label htmlFor="telefone" className="mb-2 block text-sm font-medium">
          Telefone / WhatsApp <span className="text-copper-600">*</span>
        </label>
        <input
          id="telefone"
          name="telefone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(00) 00000-0000"
          required
          onInput={(e) => {
            const input = e.currentTarget;
            input.value = formatPhone(input.value);
          }}
          className={`${field} h-12`}
          {...a11y("telefone")}
        />
        {err("telefone")}
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={`${field} h-12`}
          {...a11y("email")}
        />
        {err("email")}
      </div>
      <div>
        <label htmlFor="equipamento" className="mb-2 block text-sm font-medium">
          Equipamento <span className="text-copper-600">*</span>
        </label>
        <select
          id="equipamento"
          name="equipamento"
          required
          defaultValue=""
          className={`${field} h-12 appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235d6876' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
          {...a11y("equipamento")}
        >
          <option value="" disabled>
            Selecione
          </option>
          {equipamentos.map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>
        {err("equipamento")}
      </div>
      <div>
        <label htmlFor="potencia" className="mb-2 block text-sm font-medium">
          Potência <span className="font-normal text-steel-500">(se souber)</span>
        </label>
        <input id="potencia" name="potencia" placeholder="ex.: 7,5 cv" className={`${field} h-12`} />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 block text-sm font-medium">Urgência</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { value: "normal", label: "Normal", hint: "Prazo padrão" },
            { value: "urgente", label: "Urgente", hint: "Equipamento parado" },
          ].map((o) => (
            <label
              key={o.value}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-paper-300 bg-white px-4 py-3 transition-colors has-checked:border-copper-500 has-checked:bg-copper-500/5 has-focus-visible:ring-4 has-focus-visible:ring-copper-500/20"
            >
              <input
                type="radio"
                name="urgencia"
                value={o.value}
                defaultChecked={o.value === "normal"}
                className="size-4 accent-copper-600"
              />
              <span className="text-sm">
                <span className="font-medium">{o.label}</span>
                <span className="text-steel-500"> · {o.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="mensagem" className="mb-2 block text-sm font-medium">
          O que está acontecendo? <span className="text-copper-600">*</span>
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={4}
          required
          placeholder="Ex.: motor de 10 cv da bomba de recalque desarmando na partida, com cheiro de queimado."
          className={`${field} resize-y py-3`}
          {...a11y("mensagem")}
        />
        {err("mensagem")}
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="coleta" className="size-4 accent-copper-600" />
        Preciso que retirem o equipamento no local
      </label>

      <div className="flex flex-col gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-whats w-full">
          <WhatsAppIcon className="size-5" />
          Enviar pelo WhatsApp
        </button>
        <p id="form-nota" className="text-center text-xs leading-relaxed text-steel-500">
          Montamos a mensagem com seus dados e abrimos o WhatsApp para você enviar. Usamos as informações só para
          responder ao seu pedido. Prefere e-mail?{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-copper-600 underline underline-offset-2">
            {site.email}
          </a>
        </p>
        <p role="status" aria-live="polite" className="text-center text-sm">
          {sentLink ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-whats-600/10 px-4 py-2 text-whats-600">
              <Send className="size-4" aria-hidden />
              Abrimos o WhatsApp com a sua mensagem.{" "}
              <a href={sentLink} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                Não abriu? Toque aqui.
              </a>
            </span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
