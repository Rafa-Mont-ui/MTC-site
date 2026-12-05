import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  id?: string;
  /** "split": título à esquerda e texto de apoio à direita (desktop) */
  layout?: "stack" | "split";
};

export function SectionHeading({ eyebrow, title, lead, tone = "light", id, layout = "split" }: Props) {
  const eyebrowColor = tone === "light" ? "text-copper-600" : "text-copper-400";
  const leadColor = tone === "light" ? "text-steel-500" : "text-steel-300";

  if (layout === "stack") {
    return (
      <header className="max-w-3xl">
        <p className={`eyebrow ${eyebrowColor}`}>{eyebrow}</p>
        <h2 id={id} data-split className="mt-5 font-display text-display-lg">
          {title}
        </h2>
        {lead ? <p className={`mt-6 text-lead ${leadColor}`}>{lead}</p> : null}
      </header>
    );
  }

  return (
    <header className="grid items-end gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className={`eyebrow ${eyebrowColor}`}>{eyebrow}</p>
        <h2 id={id} data-split className="mt-5 font-display text-display-lg">
          {title}
        </h2>
      </div>
      {lead ? <p className={`text-lead lg:col-span-5 lg:pb-2 ${leadColor}`}>{lead}</p> : null}
    </header>
  );
}
