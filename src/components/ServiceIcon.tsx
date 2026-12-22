import { Thermometer, Lamp, Sparkles, Sun, PlugZap, Search, Home, ShieldCheck, LampCeiling, BatteryCharging, AirVent, BellRing } from "lucide-react";
import type { ServiceIcon as Kind } from "../data";

const map = { thermostat: Thermometer, lamp: Lamp, strip: Sparkles, sun: Sun, plug: PlugZap, search: Search, home: Home, shield: ShieldCheck, loft: LampCeiling, ev: BatteryCharging, piv: AirVent, doorbell: BellRing } as const;

export function ServiceIcon({ kind, className = "h-6 w-6" }: { kind: Kind; className?: string }) {
  const I = map[kind];
  return <I className={className} aria-hidden="true" strokeWidth={1.7} />;
}
