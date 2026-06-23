"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { PopsRecord, StatusLabel } from "@/types/pops";
import StatusBadge from "./StatusBadge";
import Tag from "./Tag";
import { getCatalogNumber } from "@/data/pops";
import { typeStyle, catalogNumber } from "@/lib/typeTaxonomy";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-ink/40">
      Loading map…
    </div>
  ),
});

type FilterKey =
  | "indoor"
  | "outdoor"
  | "seating"
  | "lunch"
  | "rain"
  | "quiet"
  | "nearSubway"
  | "verified"
  | "needsCheck"
  | "reportedIssue";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "indoor", label: "Indoor" },
  { key: "outdoor", label: "Outdoor" },
  { key: "seating", label: "Has Seating" },
  { key: "lunch", label: "Good for Lunch" },
  { key: "rain", label: "Good for Rain" },
  { key: "quiet", label: "Quiet" },
  { key: "nearSubway", label: "Near Subway" },
  { key: "verified", label: "Verified Open" },
  { key: "needsCheck", label: "Needs Check" },
  { key: "reportedIssue", label: "Reported Issue" },
];

function matchesFilter(p: PopsRecord, key: FilterKey): boolean {
  switch (key) {
    case "indoor":
      return p.amenities.includes("indoor");
    case "outdoor":
      return !p.amenities.includes("indoor");
    case "seating":
      return p.amenities.includes("seating");
    case "lunch":
      return p.goodFor.includes("Lunch");
    case "rain":
      return p.goodFor.includes("Rain");
    case "quiet":
      return p.goodFor.includes("Quiet");
    case "nearSubway":
      return p.nearby.some((n) => n.type === "subway");
    case "verified":
      return p.status === ("Verified Open" as StatusLabel);
    case "needsCheck":
      return p.status === ("Needs Check" as StatusLabel);
    case "reportedIssue":
      return p.status === ("Reported Issue" as StatusLabel);
  }
}

export default function MapExplorer({ records }: { records: PopsRecord[] }) {
  const [active, setActive] = useState<FilterKey[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (active.length === 0) return records;
    return records.filter((p) => active.every((f) => matchesFilter(p, f)));
  }, [records, active]);

  function toggle(key: FilterKey) {
    setActive((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }

  return (
    <div className="flex h-[calc(100vh-69px)] flex-col">
      <div className="flex gap-2 overflow-x-auto border-b border-line bg-cream px-5 py-3 sm:px-8">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => toggle(f.key)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              active.includes(f.key)
                ? "border-clay bg-clay text-cream"
                : "border-line bg-white text-ink/70 hover:border-clay/50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col-reverse sm:flex-row sm:overflow-hidden">
        <aside className="flex h-[45vh] flex-col overflow-y-auto border-t border-line bg-cream sm:h-auto sm:w-[400px] sm:border-t-0 sm:border-r">
          <div className="border-b border-line px-5 py-3 text-sm text-ink/60">
            {filtered.length} {filtered.length === 1 ? "space" : "spaces"} found
          </div>
          <ul className="divide-y divide-line">
            {filtered.map((p) => (
              <li key={p.slug}>
                <button
                  onClick={() => setSelected(p.slug)}
                  className={`flex w-full gap-3 px-5 py-4 text-left transition hover:bg-cream-deep ${
                    selected === p.slug ? "bg-cream-deep" : ""
                  }`}
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                    <Image src={p.image} alt={p.imageAlt} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-base leading-snug">{p.name}</p>
                      <span className="field-label shrink-0 text-[10px] text-ink/35">
                        {catalogNumber(getCatalogNumber(p.slug))}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink/60">{p.neighborhood}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <StatusBadge status={p.status} />
                      <span
                        className="field-label rounded-full px-2 py-0.5 text-[10px] text-cream"
                        style={{ backgroundColor: typeStyle(p.popsType).color }}
                      >
                        {typeStyle(p.popsType).code}
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-5 py-10 text-center text-sm text-ink/50">
                No spaces match these filters yet.
              </li>
            )}
          </ul>
        </aside>

        <div className="relative h-[55vh] flex-1 sm:h-auto">
          <MapView records={filtered} activeSlug={selected} onSelect={setSelected} />
          {selected && (
            <PreviewCard
              pops={records.find((p) => p.slug === selected)!}
              onClose={() => setSelected(null)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function PreviewCard({ pops, onClose }: { pops: PopsRecord; onClose: () => void }) {
  return (
    <div className="absolute bottom-4 left-4 right-4 z-[1000] mx-auto max-w-sm overflow-hidden rounded-2xl border border-line bg-white shadow-xl sm:left-4 sm:right-auto">
      <button
        onClick={onClose}
        className="absolute right-2 top-2 z-10 rounded-full bg-white/90 px-2 py-1 text-xs font-medium shadow"
      >
        ✕
      </button>
      <div className="relative h-32 w-full">
        <Image src={pops.image} alt={pops.imageAlt} fill className="object-cover" sizes="400px" />
      </div>
      <div className="p-4">
        <p className="font-display text-lg leading-snug">{pops.name}</p>
        <p className="mt-0.5 text-xs text-ink/60">{pops.address}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <StatusBadge status={pops.status} />
          <Tag>{pops.popsType}</Tag>
        </div>
        <Link
          href={`/pops/${pops.slug}`}
          className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-cream hover:bg-clay"
        >
          View Detail Page
        </Link>
      </div>
    </div>
  );
}
