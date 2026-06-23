import Image from "next/image";
import Link from "next/link";
import { PopsRecord } from "@/types/pops";
import StatusBadge from "./StatusBadge";
import Tag from "./Tag";
import { AMENITY_LABELS } from "@/types/pops";

export default function PopsCard({ pops }: { pops: PopsRecord }) {
  return (
    <Link
      href={`/pops/${pops.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={pops.image}
          alt={pops.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <StatusBadge status={pops.status} className="absolute left-3 top-3 shadow-sm" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="font-display text-xl leading-snug">{pops.name}</p>
          <p className="mt-1 text-sm text-ink/60">
            {pops.neighborhood} · {pops.popsType}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-ink/70">{pops.shortDescription}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {pops.goodFor.slice(0, 3).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 text-[11px] text-ink/40">
          {pops.amenities.slice(0, 4).map((a) => (
            <span key={a}>{AMENITY_LABELS[a]}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
