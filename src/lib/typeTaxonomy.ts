import { PopsType } from "@/types/pops";

// Field-guide-style color coding by POPS type, the way a nature guide
// color-codes plates by family (warblers vs. sparrows, etc). Each type gets
// a consistent hue used for the catalog tag, card accent, and legend.
export const TYPE_TAXONOMY: Record<PopsType, { code: string; color: string; bg: string; label: string }> = {
  Plaza: { code: "PLZ", color: "#a8401f", bg: "#a8401f1a", label: "Plaza" },
  "Urban Plaza": { code: "PLZ", color: "#a8401f", bg: "#a8401f1a", label: "Urban Plaza" },
  "Residential Plaza": { code: "RPL", color: "#a8401f", bg: "#a8401f1a", label: "Residential Plaza" },
  Atrium: { code: "ATR", color: "#2c4631", bg: "#2c46311a", label: "Atrium" },
  Arcade: { code: "ARC", color: "#7c5a2e", bg: "#7c5a2e1a", label: "Arcade" },
  "Through-Block Connection": { code: "TBC", color: "#3d5a73", bg: "#3d5a731a", label: "Through-Block Connection" },
  "Sidewalk Widening": { code: "SDW", color: "#6b5b7a", bg: "#6b5b7a1a", label: "Sidewalk Widening" },
  "Open Air Concourse": { code: "OAC", color: "#3d5a73", bg: "#3d5a731a", label: "Open Air Concourse" },
};

export function typeStyle(type: PopsType) {
  return TYPE_TAXONOMY[type] ?? { code: "POP", color: "#7c8a82", bg: "#7c8a821a", label: type };
}

export function catalogNumber(index: number) {
  return `No. ${String(index + 1).padStart(3, "0")}`;
}
