import { clsx } from "clsx";

export default function Tag({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "clay" | "moss" | "outline";
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variant === "default" && "bg-cream-deep text-ink/70",
        variant === "clay" && "bg-clay text-cream",
        variant === "moss" && "bg-moss text-cream",
        variant === "outline" && "border border-line text-ink/70",
        className
      )}
    >
      {children}
    </span>
  );
}
