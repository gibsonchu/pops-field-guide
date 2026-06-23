import Link from "next/link";
import {
  Compass,
  Eye,
  Clock,
  Armchair,
  CloudRain,
  Sparkles,
  Network,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "What Makes a Good POPS? | POPS Field Guide NYC",
};

const principles = [
  {
    icon: Compass,
    title: "A good POPS is easy to find",
    body:
      "It announces itself from the sidewalk — through signage, sightlines, or an obviously open entrance — instead of hiding behind a lobby desk or an unmarked door.",
  },
  {
    icon: Eye,
    title: "A good POPS feels public, not private",
    body:
      "Nothing about the space — security presence, furniture, or framing — makes a visitor feel like they need permission to be there.",
  },
  {
    icon: Sparkles,
    title: "A good POPS gives people a reason to stay",
    body:
      "Beyond a place to pass through, it offers something worth pausing for: a view, quiet, sunlight, art, or simply a comfortable place to land.",
  },
  {
    icon: Armchair,
    title: "A good POPS has comfortable seating",
    body:
      "Movable chairs beat fixed ledges. Enough seating for more than a couple of people beats a single decorative bench.",
  },
  {
    icon: CloudRain,
    title: "A good POPS works in different weather",
    body:
      "Shade in summer, shelter in rain, and some protection from wind in winter — the best spaces are usable across seasons, not just on a perfect April afternoon.",
  },
  {
    icon: Clock,
    title: "A good POPS is maintained",
    body:
      "Clean surfaces, working lighting, healthy plantings, and clear signage about hours signal that someone is still paying attention.",
  },
  {
    icon: Network,
    title: "A good POPS connects to neighborhood life",
    body:
      "It sits well with what's around it — feeding foot traffic, framing a corner, or linking blocks — rather than functioning as an isolated leftover space.",
  },
];

export default function GuidePage() {
  return (
    <div>
      <section className="border-b border-line bg-cream-deep">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-moss/10 px-3 py-1 text-xs font-semibold text-moss-deep">
            A civic design guide
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl">
            What makes a good POPS?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/70">
            We don&apos;t score every space with a star rating — public space
            is too nuanced for that. Instead, here&apos;s how we think about
            what makes a privately owned public space actually work for the
            people who use it.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="rounded-3xl border border-line bg-white p-6">
              <div className="inline-flex rounded-2xl bg-clay/10 p-3">
                <p.icon className="h-5 w-5 text-clay" />
              </div>
              <h2 className="mt-4 font-display text-xl leading-snug">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <h2 className="font-display text-3xl text-cream">
              See it in action on the map.
            </h2>
            <p className="mt-2 max-w-md text-cream/70">
              Every detail page uses these same categories to describe a
              space — Comfort, Visibility, Access, Seating, Weather
              Protection, Publicness, Maintenance, and Activity.
            </p>
          </div>
          <Link
            href="/map"
            className="inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3.5 font-medium text-cream transition hover:bg-clay-deep"
          >
            Explore the Map <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
