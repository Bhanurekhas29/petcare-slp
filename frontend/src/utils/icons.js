import {
  ShieldCheck,
  Clock,
  Receipt,
  BadgeCheck,
  Users,
  Zap,
  CalendarDays,
  Route,
  Search,
  CheckCheck,
} from "lucide-react";

export const WHY_ICONS = {
  certified: ShieldCheck,
  support: Clock,
  pricing: Receipt,
  warranty: BadgeCheck,
  team: Users,
  speed: Zap,
};

export const PROCESS_ICONS = {
  book: CalendarDays,
  arrive: Route,
  diagnose: Search,
  complete: CheckCheck,
};

export function getWhyIcon(key) {
  return WHY_ICONS[key] || ShieldCheck;
}

export function getProcessIcon(key) {
  return PROCESS_ICONS[key] || CalendarDays;
}
