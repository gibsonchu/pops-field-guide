import Image from "next/image";
import Link from "next/link";
import { PopsRecord } from "@/types/pops";
import StatusBadge from "./StatusBadge";
import Tag from "./Tag";
import { getCatalogNumber } from "@/data/pops";
import { typeStyle, catalogNumber } from "@/lib/typeTaxonomy";

export default function PopsCard({ pops }: { pops: PopsRecord }) {
  const t = typeStyle(pops.popsType);
  const num = catalogNumber(getCatalogNumber(pops.slug));

  return (
    <Link
      href={`/pops/${pops.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={pops.image}
          alt={pops.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          className="field-label absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] shadow-sm"
          style={{ backgroundColor: t.color, color: "#fbf6ec" }}
        >
          {num}
        </span>
        <StatusBadge status={pops.status} className="absolute right-3 top-3 shadow-sm" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="field-label text-[10px]"
              style={{ color: t.color }}
            >
              {t.label}
            </span>
            <span className="h-1 w-1 rounded-full bg-ink/20" />
            <span className="text-xs text-ink/50">{pops.neighborhood}</span>
          </div>
          <p className="mt-1 font-display text-xl leading-snug">{pops.name}</p>
        </div>
        <p className="text-sm leading-relaxed text-ink/70">{pops.shortDescription}</p>
        <div className="field-rule mt-auto flex flex-wrap gap-1.5 py-3">
          {pops.goodFor.slice(0, 3).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
