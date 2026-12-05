import type { SVGProps } from "react";
import {
  Activity,
  Building2,
  Camera,
  CircuitBoard,
  Clock,
  Droplets,
  Factory,
  FileText,
  Gauge,
  HardHat,
  ShieldCheck,
  Snowflake,
  Tractor,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/lib/services";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Estator com bobinas — rebobinagem */
function CoilIcon(props: IconProps) {
  const r = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.6" />
      {r.map((a, i) => (
        <path
          key={i}
          d={`M${(12 + Math.cos(a) * 5.2).toFixed(2)} ${(12 + Math.sin(a) * 5.2).toFixed(2)}L${(12 + Math.cos(a) * 7.4).toFixed(2)} ${(12 + Math.sin(a) * 7.4).toFixed(2)}`}
        />
      ))}
    </svg>
  );
}

/** Rotor com massa de correção — balanceamento */
function BalanceIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="16.6" cy="7.4" r="1.2" fill="currentColor" stroke="none" />
      <path d="M3 9.2A9.5 9.5 0 0 1 8.4 3.6" />
      <path d="M8.4 3.6 6.2 3.2M8.4 3.6 7.6 5.7" />
      <path d="M21 14.8a9.5 9.5 0 0 1-5.4 5.6" />
    </svg>
  );
}

/** Carretel com espiras — fabricação de bobinas */
function BobbinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 3.5h14M5 20.5h14" />
      <path d="M7.5 3.5v17M16.5 3.5v17" />
      <path d="M7.5 7.5h9M7.5 10.5h9M7.5 13.5h9M7.5 16.5h9" />
    </svg>
  );
}

const lucideServiceIcons: Partial<Record<ServiceIconName, LucideIcon>> = {
  gauge: Gauge,
  wrench: Wrench,
  dc: Zap,
  pump: Droplets,
  panel: CircuitBoard,
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  if (name === "coil") return <CoilIcon className={className} />;
  if (name === "balance") return <BalanceIcon className={className} />;
  if (name === "bobbin") return <BobbinIcon className={className} />;
  const Icon = lucideServiceIcons[name] ?? Wrench;
  return <Icon className={className} strokeWidth={1.5} aria-hidden />;
}

const generic: Record<string, LucideIcon> = {
  factory: Factory,
  tractor: Tractor,
  droplets: Droplets,
  hardhat: HardHat,
  snowflake: Snowflake,
  building: Building2,
  camera: Camera,
  clock: Clock,
  shield: ShieldCheck,
  activity: Activity,
  truck: Truck,
  file: FileText,
};

export function GenericIcon({ name, className }: { name: string; className?: string }) {
  const Icon = generic[name] ?? Wrench;
  return <Icon className={className} strokeWidth={1.5} aria-hidden />;
}

/** Glifo do WhatsApp para botões de "fale conosco" */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.51-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}
