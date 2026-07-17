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
  Zap,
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
  Zap,
};

export function DynamicIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] ?? Rocket;
  return <Icon className={className} />;
}
