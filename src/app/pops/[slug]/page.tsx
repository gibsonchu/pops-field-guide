import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Train,
  Coffee,
  BookOpen,
  Trees,
  Droplets,
  Wrench,
  Phone,
  ExternalLink,
} from "lucide-react";
import { popsRecords, getPopsBySlug, getCatalogNumber } from "@/data/pops";
import StatusBadge from "@/components/StatusBadge";
import Tag from "@/components/Tag";
import AmenityIcons from "@/components/AmenityIcons";
import DesignProfileGrid from "@/components/DesignProfileGrid";
import FieldPlate from "@/components/FieldPlate";
import { typeStyle, catalogNumber } from "@/lib/typeTaxonomy";

export function generateStaticParams() {
  return popsRecords.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pops = getPopsBySlug(slug);
  if (!pops) return {};
  return {
    title: `${pops.name} | POPS Field Guide NYC`,
    description: pops.shortDescription,
  };
}

const NEARBY_ICONS = {
  subway: Train,
  cafe: Coffee,
  library: BookOpen,
  park: Trees,
  restroom: Droplets,
  pops: MapPin,
};

export default async function PopsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pops = getPopsBySlug(slug);
  if (!pops) notFound();

  const t = typeStyle(pops.popsType);
  const num = catalogNumber(getCatalogNumber(pops.slug));
  const sameFamily = popsRecords.filter((p) => p.popsType === pops.popsType && p.slug !== pops.slug);

  return (
    <article>
      {/* Specimen header bar */}
      <div className="field-rule flex items-center justify-between bg-cream-deep px-5 py-2 text-xs sm:px-8" style={{ borderColor: t.color }}>
        <span className="field-label" style={{ color: t.color }}>
          {num} · {t.label}
        </span>
        <span className="field-label text-ink/40">POPS Field Guide</span>
      </div>

      {/* Hero */}
      <section className="relative h-[55vh] min-h-[380px] w-full">
        <Image src={pops.image} alt={pops.imageAlt} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 pb-8 sm:px-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <StatusBadge status={pops.status} />
            <span
              className="field-label inline-flex items-center rounded-full px-3 py-1 text-[11px] text-cream"
              style={{ backgroundColor: t.color }}
            >
              {t.code} · {t.label}
            </span>
          </div>
          <h1 className="font-display text-3xl text-cream sm:text-5xl">{pops.name}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-cream/80">
            <MapPin className="h-4 w-4" /> {pops.address} · {pops.neighborhood}, {pops.borough}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {pops.goodFor.map((tag) => (
              <Tag key={tag} variant="clay">
                {tag}
              </Tag>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-12">
          {/* What it feels like */}
          <section>
            <h2 className="font-display text-2xl">What it feels like</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/75">{pops.feelsLike}</p>
          </section>

          {/* Best things to do */}
          <section>
            <h2 className="font-display text-2xl">Best things to do here</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {pops.bestThingsToDo.map((item) => (
                <div key={item.tag} className="rounded-2xl border border-line bg-white p-4">
                  <Tag variant="moss">{item.tag}</Tag>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How to enter — field marks */}
          <section>
            <h2 className="font-display text-2xl">How to enter</h2>
            <p className="mt-2 max-w-2xl text-sm text-ink/60">
              Field marks — the cues that help you identify the entrance, the
              way a guide annotates the features that identify a species.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <ol className="space-y-4 rounded-2xl border border-line bg-white p-5">
                <FieldMark n={1} label="Entrance" value={pops.entranceNotes.description} color={t.color} />
                <FieldMark n={2} label="Street-facing cues" value={pops.entranceNotes.streetCues} color={t.color} />
                <FieldMark n={3} label="Lobby / floor notes" value={pops.entranceNotes.lobbyNotes} color={t.color} />
                <FieldMark
                  n={4}
                  label="Looks private from outside?"
                  value={pops.entranceNotes.looksPrivate ? "Yes — look closely for the public entrance." : "No — reads clearly as public space."}
                  color={t.color}
                />
              </ol>
              <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line bg-cream-deep p-5 text-center">
                <MapPin className="h-6 w-6 text-clay" />
                <p className="text-sm font-medium text-ink/70">“Look for this” photo</p>
                <p className="text-xs text-ink/50">{pops.entranceNotes.lookForPhotoCaption}</p>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section>
            <h2 className="font-display text-2xl">Amenities</h2>
            <div className="mt-4">
              <AmenityIcons amenities={pops.amenities} />
            </div>
          </section>

          {/* Design Profile */}
          <section>
            <h2 className="font-display text-2xl">Design profile</h2>
            <p className="mt-2 max-w-2xl text-sm text-ink/60">
              Not a star rating — a descriptive snapshot of how this space
              actually performs, category by category.
            </p>
            <div className="mt-4">
              <DesignProfileGrid profile={pops.designProfile} />
            </div>
          </section>

          {/* Open / Accessible / Maintained */}
          <section>
            <h2 className="font-display text-2xl">Open, accessible, maintained?</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Required public hours" value={pops.requiredHours ?? "Not posted / unknown"} />
              <Field label="Last checked" value={new Date(pops.lastChecked).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} />
              <Field label="Known issues" value={pops.knownIssues ?? "None reported"} />
              <Field label="Maintenance notes" value={pops.maintenanceNotes ?? "No notes yet"} />
              <Field label="Accessibility notes" value={pops.accessibilityNotes ?? "Not yet assessed"} className="sm:col-span-2" />
            </div>
          </section>

          {/* Who is responsible */}
          <section>
            <h2 className="font-display text-2xl">Who is responsible?</h2>
            <div className="mt-4 rounded-2xl border border-line bg-white p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Building owner" value={pops.responsibleParty.buildingOwner ?? "Not listed"} />
                <Field label="Managing entity" value={pops.responsibleParty.managingEntity ?? "Not listed"} />
              </div>
              {pops.responsibleParty.reportingNotes && (
                <p className="mt-3 rounded-xl bg-cream-deep p-3 text-sm text-ink/70">
                  <Wrench className="mr-1.5 inline h-4 w-4 text-clay" />
                  {pops.responsibleParty.reportingNotes}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-medium">
                {pops.responsibleParty.link311 && (
                  <a href={pops.responsibleParty.link311} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-clay hover:underline">
                    <Phone className="h-4 w-4" /> Contact 311
                  </a>
                )}
                {pops.responsibleParty.dcpLink && (
                  <a href={pops.responsibleParty.dcpLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-clay hover:underline">
                    <ExternalLink className="h-4 w-4" /> NYC Planning
                  </a>
                )}
                {pops.responsibleParty.apopsLink && (
                  <a href={pops.responsibleParty.apopsLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-clay hover:underline">
                    <ExternalLink className="h-4 w-4" /> APOPS
                  </a>
                )}
              </div>
            </div>
            <Link
              href="/report"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream hover:bg-clay"
            >
              Report a problem at this POPS
            </Link>
          </section>

          {/* Compare similar specimens */}
          {sameFamily.length > 0 && (
            <section>
              <span className="field-label text-xs" style={{ color: t.color }}>
                Same family · {t.label}
              </span>
              <h2 className="mt-1 font-display text-2xl">Compare similar spaces</h2>
              <div className="mt-4">
                <FieldPlate records={sameFamily} />
              </div>
            </section>
          )}
        </div>

        {/* Sidebar: Nearby + sources */}
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="font-display text-xl">Nearby</h3>
            <ul className="mt-3 space-y-3">
              {pops.nearby.map((n, i) => {
                const Icon = NEARBY_ICONS[n.type];
                return (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                    <div>
                      <p className="font-medium text-ink/80">{n.name}</p>
                      {n.note && <p className="text-ink/50">{n.note}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="font-display text-xl">Sources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {pops.sourceLinks.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-clay hover:underline">
                    <ExternalLink className="h-3.5 w-3.5" /> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}

function Field({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">{label}</p>
      <p className="mt-1 text-sm leading-relaxed text-ink/75">{value}</p>
    </div>
  );
}

function FieldMark({ n, label, value, color }: { n: number; label: string; value: string; color: string }) {
  return (
    <li className="flex gap-3">
      <span
        className="field-label flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] text-cream"
        style={{ backgroundColor: color }}
      >
        {n}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">{label}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-ink/75">{value}</p>
      </div>
    </li>
  );
}
