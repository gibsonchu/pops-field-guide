import { TYPE_TAXONOMY } from "@/lib/typeTaxonomy";

const order: (keyof typeof TYPE_TAXONOMY)[] = [
  "Atrium",
  "Urban Plaza",
  "Arcade",
  "Through-Block Connection",
  "Residential Plaza",
];

export default function TypeLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {order.map((key) => {
        const t = TYPE_TAXONOMY[key];
        return (
          <div key={key} className="flex items-center gap-1.5">
            <span
              className="field-label inline-flex h-5 w-8 items-center justify-center rounded text-[9px] text-cream"
              style={{ backgroundColor: t.color }}
            >
              {t.code}
            </span>
            <span className="text-xs text-ink/60">{t.label}</span>
          </div>
        );
      })}
    </div>
  );
}
