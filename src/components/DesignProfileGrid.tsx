import { clsx } from "clsx";
import { DesignProfile, DESIGN_PROFILE_LABELS, DesignProfileKey, ProfileRating } from "@/types/pops";

const ratingStyles: Record<ProfileRating, string> = {
  Strong: "bg-moss text-cream",
  Mixed: "bg-amber-500 text-white",
  Limited: "bg-clay text-cream",
  Unknown: "bg-mist text-cream",
};

const order: DesignProfileKey[] = [
  "comfort",
  "visibility",
  "access",
  "seating",
  "weatherProtection",
  "publicness",
  "maintenance",
  "activity",
];

export default function DesignProfileGrid({ profile }: { profile: DesignProfile }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {order.map((key) => {
        const entry = profile[key];
        return (
          <div key={key} className="rounded-2xl border border-line bg-cream p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-lg">{DESIGN_PROFILE_LABELS[key]}</p>
              <span
                className={clsx(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  ratingStyles[entry.rating]
                )}
              >
                {entry.rating}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{entry.note}</p>
          </div>
        );
      })}
    </div>
  );
}
