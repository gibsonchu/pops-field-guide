import {
  Armchair,
  Table,
  TreeDeciduous,
  Home,
  Accessibility,
  Sprout,
  Palette,
  ShowerHead,
  Plug,
  UtensilsCrossed,
  Waves,
  Lightbulb,
} from "lucide-react";
import { AmenityKey, AMENITY_LABELS } from "@/types/pops";

const ICONS: Record<AmenityKey, React.ComponentType<{ className?: string }>> = {
  seating: Armchair,
  tables: Table,
  shade: TreeDeciduous,
  indoor: Home,
  ada: Accessibility,
  plants: Sprout,
  publicArt: Palette,
  restrooms: ShowerHead,
  outlets: Plug,
  foodNearby: UtensilsCrossed,
  waterFeature: Waves,
  lighting: Lightbulb,
};

export default function AmenityIcons({ amenities }: { amenities: AmenityKey[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {amenities.map((key) => {
        const Icon = ICONS[key];
        return (
          <div
            key={key}
            className="flex items-center gap-2.5 rounded-xl border border-line bg-cream px-3.5 py-3"
          >
            <Icon className="h-4.5 w-4.5 shrink-0 text-clay" />
            <span className="text-sm font-medium text-ink/80">{AMENITY_LABELS[key]}</span>
          </div>
        );
      })}
    </div>
  );
}
