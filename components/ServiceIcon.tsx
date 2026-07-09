import { Droplets, Layers, ShieldCheck, Wrench } from "lucide-react";
import type { Service } from "@/lib/services";

const ICONS = {
  wrench: Wrench,
  layers: Layers,
  droplets: Droplets,
  "shield-check": ShieldCheck,
} as const;

export default function ServiceIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: Service["icon"];
  className?: string;
}) {
  const Icon = ICONS[icon];
  return <Icon className={className} aria-hidden="true" />;
}
