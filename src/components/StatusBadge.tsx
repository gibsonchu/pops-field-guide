import { StatusLabel } from "@/types/pops";
import { clsx } from "clsx";
import { CheckCircle2, AlertTriangle, HelpCircle, Circle } from "lucide-react";

const styles: Record<StatusLabel, string> = {
  "Verified Open": "bg-moss/10 text-moss-deep",
  "Needs Check": "bg-amber-100 text-amber-800",
  "Reported Issue": "bg-clay/10 text-clay-deep",
  Unknown: "bg-mist/10 text-mist",
};

const icons: Record<StatusLabel, React.ComponentType<{ className?: string }>> = {
  "Verified Open": CheckCircle2,
  "Needs Check": HelpCircle,
  "Reported Issue": AlertTriangle,
  Unknown: Circle,
};

export default function StatusBadge({ status, className }: { status: StatusLabel; className?: string }) {
  const Icon = icons[status];
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        styles[status],
        className
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {status}
    </span>
  );
}
