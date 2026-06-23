import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { popsRecords } from "@/data/pops";
import PopsCard from "@/components/PopsCard";
import FieldPlate from "@/components/FieldPlate";
import TypeLegend from "@/components/TypeLegend";
import { GoodForTag } from "@/types/pops";

function byTag(tag: GoodForTag) {
  return popsRecords.filter((p) => p.goodFor.includes(tag)).slice(0, 3);
}

export default function Home() {
  const featured = popsRecords.slice(0, 3);
  const lunch = byTag("Lunch");
  const indoor = popsRecords.filter((p) => p.amenities.includes("indoor")).slice(0, 3);
  const rain = byTag("Rain");
  const quiet = byTag("Quiet");
  const recent = [...popsRecords]
    .sort((a, b) => (a.lastChecked < b.lastChecked ? 1 : -1))
    .slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-cream-deep">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-clay/10 px-3 py-1 text-xs font-semibold text-clay-deep">
              <Sparkles className="h-3.5 w-3.5" /> A field guide, not a database
            </span>
            <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              Find NYC&apos;s hidden public spaces.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/70">
              Explore privately owned public spaces across New York City —
              where to sit, what to do there, how to get in, and whether they
              actually feel public.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-cream transition hover:bg-clay"
              >
                Explore the Map <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/guide"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-medium text-ink transition hover:border-clay hover:text-clay"
              >
                Learn What Makes a Good POPS
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {featured.map((p, i) => (
              <div
                key={p.slug}
                className={`overflow-hidden rounded-2xl bg-cover bg-center shadow-md ${
                  i === 0 ? "col-span-2 h-48 sm:h-56" : "h-40"
                }`}
                style={{ backgroundImage: `url(${p.image})` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* What is a POPS */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl">What is a POPS?</h2>
              <p className="mt-3 leading-relaxed text-ink/70">
                Privately Owned Public Spaces are plazas, atriums, arcades,
                and through-block connections that private building owners
                are required to keep open to the public — usually in exchange
                for the right to build bigger. There are over 500 of them
                across NYC, and most New Yorkers walk past them without
                knowing they&apos;re allowed inside.
              </p>
            </div>
            <Link
              href="/guide"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink/20 px-5 py-3 text-sm font-medium hover:border-clay hover:text-clay"
            >
              Read the design guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Field Plate — full specimen sheet */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="field-label text-xs text-ink/40">Plate I</span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl">
                The full field plate
              </h2>
              <p className="mt-1 text-sm text-ink/60">
                Every cataloged space at a glance, numbered for quick reference.
              </p>
            </div>
            <Link href="/map" className="text-sm font-medium text-clay hover:underline">
              Open full map →
            </Link>
          </div>
          <div className="mt-6">
            <FieldPlate records={popsRecords} />
          </div>
          <div className="mt-5">
            <TypeLegend />
          </div>
        </div>
      </section>

      <CardRow title="Featured POPS" subtitle="A starting point for your next visit" records={featured} />
      <CardRow title="Best for Lunch" subtitle="Seating, tables, and food nearby" records={lunch} tone="cream-deep" />
      <CardRow title="Best Indoor Spaces" subtitle="Climate-controlled and open year-round" records={indoor} />
      <CardRow title="Best for Getting Out of the Rain" subtitle="Fully covered, no umbrella required" records={rain} tone="cream-deep" />
      <CardRow title="Best Quiet Spaces" subtitle="A place to think, read, or just sit" records={quiet} />
      <CardRow
        title="Recently Added / Recently Checked"
        subtitle="Field notes updated by our team"
        records={recent}
        tone="cream-deep"
      />

      {/* Bottom CTA */}
      <section className="border-t border-line bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <h2 className="font-display text-3xl text-cream">
              Start exploring on the map.
            </h2>
            <p className="mt-2 max-w-md text-cream/70">
              Filter by what you need right now — lunch, quiet, rain cover —
              and see what&apos;s nearby.
            </p>
          </div>
          <Link
            href="/map"
            className="inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3.5 font-medium text-cream transition hover:bg-clay-deep"
          >
            <MapPin className="h-4 w-4" /> Explore the Map
          </Link>
        </div>
      </section>
    </div>
  );
}

function CardRow({
  title,
  subtitle,
  records,
  tone = "cream",
}: {
  title: string;
  subtitle: string;
  records: typeof popsRecords;
  tone?: "cream" | "cream-deep";
}) {
  if (records.length === 0) return null;
  return (
    <section className={`border-b border-line ${tone === "cream-deep" ? "bg-cream-deep" : "bg-cream"}`}>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex items-baseline justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl">{title}</h2>
            <p className="mt-1 text-sm text-ink/60">{subtitle}</p>
          </div>
          <Link href="/map" className="hidden text-sm font-medium text-clay hover:underline sm:inline">
            View all
          </Link>
        </div>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {records.map((p) => (
            <PopsCard key={p.slug} pops={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
