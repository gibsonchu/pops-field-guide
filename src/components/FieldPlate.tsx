import Image from "next/image";
import Link from "next/link";
import { PopsRecord } from "@/types/pops";
import { getCatalogNumber } from "@/data/pops";
import { typeStyle, catalogNumber } from "@/lib/typeTaxonomy";

// A contact-sheet style identification plate, the way a field guide lays
// out a full plate of specimens at once for quick visual comparison.
export default function FieldPlate({ records }: { records: PopsRecord[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
      {records.map((p) => {
        const t = typeStyle(p.popsType);
        return (
          <Link
            key={p.slug}
            href={`/pops/${p.slug}`}
            className="group relative flex aspect-square flex-col bg-cream"
          >
            <div className="relative flex-1 overflow-hidden">
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                sizes="220px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <span
                className="field-label absolute left-1.5 top-1.5 rounded px-1.5 py-0.5 text-[9px] text-cream shadow-sm"
                style={{ backgroundColor: t.color }}
              >
                {catalogNumber(getCatalogNumber(p.slug))}
              </span>
            </div>
            <div className="bg-white px-2 py-1.5">
              <p className="truncate text-[12px] font-semibold leading-tight text-ink">{p.name}</p>
              <p className="field-label truncate text-[9px] leading-tight" style={{ color: t.color }}>
                {t.label}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
