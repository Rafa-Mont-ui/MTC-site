type Props = {
  items: string[];
  label: string;
  className?: string;
  itemClassName?: string;
  duration?: string;
};

/** Faixa contínua em CSS puro (pausa no hover, parada com movimento reduzido). */
export function Marquee({ items, label, className = "", itemClassName = "", duration = "45s" }: Props) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className={`flex shrink-0 items-center ${itemClassName}`}>
          <span className="px-6 md:px-9">{item}</span>
          <span aria-hidden className="size-1.5 rotate-45 bg-copper-500" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee ${className}`}
      style={{ ["--marquee-duration" as string]: duration }}
      role="region"
      aria-label={label}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}
