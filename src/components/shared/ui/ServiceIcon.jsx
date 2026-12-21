"use client";

import { BarChart3, Briefcase, Cloud, Code2, Megaphone, Palette, ShieldCheck } from "lucide-react";

const icons = {
  code: Code2,
  palette: Palette,
  megaphone: Megaphone,
  chart: BarChart3,
  cloud: Cloud,
  briefcase: Briefcase,
  shield: ShieldCheck,
};

export const serviceIconOptions = Object.keys(icons);

export default function ServiceIcon({ name, size = 28 }) {
  const Icon = icons[name] || Briefcase;
  return <Icon size={size} />;
}
