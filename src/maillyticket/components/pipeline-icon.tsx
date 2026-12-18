import { Building2, CreditCard, Headphones, HeartHandshake, Monitor, Users } from "lucide-react";

import { cn } from "@/lib/utils";

const icons = {
  headphones: Headphones,
  "credit-card": CreditCard,
  users: Users,
  heart: HeartHandshake,
  monitor: Monitor,
  building: Building2,
};

export function PipelineIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Headphones;
  return <Icon className={cn("size-5", className)} strokeWidth={1.9} />;
}
