"use client";

import {
  Search,
  Workflow,
  MessageCircle,
  MousePointerClick,
  BarChart3,
  Sparkles,
  Globe,
  HeartHandshake,
  Rocket,
  TrendingUp,
  TrendingDown,
  Repeat,
  Users,
  Network,
  Zap,
  Store,
  ShoppingBag,
  Package,
  Factory,
  Plane,
  Crown,
  Compass,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Search,
  Workflow,
  MessageCircle,
  MousePointerClick,
  BarChart3,
  Sparkles,
  Globe,
  HeartHandshake,
  Rocket,
  TrendingUp,
  TrendingDown,
  Repeat,
  Users,
  Network,
  Zap,
  Store,
  ShoppingBag,
  Package,
  Factory,
  Plane,
  Crown,
  Compass,
};

// Case-insensitive index so "workflow"/"Workflow"/"WORKFLOW" all resolve.
const LOWER_MAP: Record<string, LucideIcon> = Object.fromEntries(
  Object.entries(MAP).map(([k, v]) => [k.toLowerCase(), v])
);

export function DynamicIcon({
  name,
  className,
}: {
  name?: string | null;
  className?: string;
}) {
  const key = typeof name === "string" ? name.trim().toLowerCase() : "";
  const Icon = (key && LOWER_MAP[key]) || Rocket;
  if (name && !LOWER_MAP[key]) {
    // eslint-disable-next-line no-console
    console.warn(`[report] unknown icon "${name}" — using fallback`);
  }
  return <Icon className={className} />;
}
