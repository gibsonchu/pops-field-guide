"use client";

import { useState } from "react";
import {
  Lock,
  Armchair,
  SignpostBig,
  Wrench,
  Accessibility,
  ShieldAlert,
  Construction,
  ExternalLink,
  Phone,
} from "lucide-react";
import { clsx } from "clsx";

const problems = [
  { key: "closed", label: "Closed or locked", icon: Lock },
  { key: "seating", label: "Missing seating", icon: Armchair },
  { key: "signage", label: "Missing signage", icon: SignpostBig },
  { key: "maintenance", label: "Poor maintenance", icon: Wrench },
  { key: "accessibility", label: "Accessibility issue", icon: Accessibility },
  { key: "security", label: "Security told me to leave", icon: ShieldAlert },
  { key: "construction", label: "Construction blocking access", icon: Construction },
] as const;

type ProblemKey = (typeof problems)[number]["key"];

const nextSteps: Record<ProblemKey, { title: string; body: string; links: { label: string; url: string }[] }[]> = {
  closed: [
    {
      title: "Contact 311",
      body: "POPS are legally required to stay open during posted hours. 311 can log a complaint against the property for restricting required public access.",
      links: [{ label: "File a 311 complaint", url: "https://portal.311.nyc.gov/" }],
    },
    {
      title: "Contact NYC Department of City Planning",
      body: "DCP maintains the official POPS database and can confirm the required public hours for this specific space.",
      links: [{ label: "DCP POPS Map", url: "https://capitalplanning.nyc.gov/pops" }],
    },
  ],
  seating: [
    {
      title: "Submit to APOPS",
      body: "The Municipal Art Society's APOPS project tracks design and amenity issues across the POPS network and advocates for improvements.",
      links: [{ label: "APOPS", url: "https://apops.mas.org/" }],
    },
  ],
  signage: [
    {
      title: "Contact NYC Department of City Planning",
      body: "Required public space signage is part of most POPS zoning agreements. DCP can confirm what signage is legally required at this location.",
      links: [{ label: "DCP POPS Map", url: "https://capitalplanning.nyc.gov/pops" }],
    },
  ],
  maintenance: [
    {
      title: "Contact building management if known",
      body: "Routine maintenance issues are often fastest to resolve by flagging them directly to the building's management office.",
      links: [],
    },
    {
      title: "Contact 311",
      body: "If maintenance issues persist, 311 can log a complaint for the city to follow up on.",
      links: [{ label: "File a 311 complaint", url: "https://portal.311.nyc.gov/" }],
    },
  ],
  accessibility: [
    {
      title: "Contact 311",
      body: "Accessibility issues at a required public space can be reported to the city, which can follow up with the property owner.",
      links: [{ label: "File a 311 complaint", url: "https://portal.311.nyc.gov/" }],
    },
  ],
  security: [
    {
      title: "Contact NYC Department of City Planning",
      body: "Being asked to leave a legally required public space during posted hours may violate the property's zoning agreement. DCP can confirm the space's requirements.",
      links: [{ label: "DCP POPS Map", url: "https://capitalplanning.nyc.gov/pops" }],
    },
    {
      title: "Submit to APOPS",
      body: "APOPS tracks reports of restricted public access across the city and can add context to ongoing advocacy efforts.",
      links: [{ label: "APOPS", url: "https://apops.mas.org/" }],
    },
  ],
  construction: [
    {
      title: "Contact building management if known",
      body: "Temporary construction access issues are usually best resolved directly with the property's management office.",
      links: [],
    },
    {
      title: "Contact 311",
      body: "If construction has blocked required public access for an extended period, 311 can log a complaint.",
      links: [{ label: "File a 311 complaint", url: "https://portal.311.nyc.gov/" }],
    },
  ],
};

export default function ReportPage() {
  const [selected, setSelected] = useState<ProblemKey | null>(null);

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <h1 className="font-display text-4xl">Report an issue</h1>
      <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink/70">
        If a POPS is closed, inaccessible, poorly maintained, or missing
        required amenities, here&apos;s where to go. This is guidance, not a
        live reporting form — for the MVP, we point you to the right place
        rather than collecting reports ourselves.
      </p>

      <div className="mt-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-ink/50">
          What problem did you notice?
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {problems.map((p) => (
            <button
              key={p.key}
              onClick={() => setSelected(p.key)}
              className={clsx(
                "flex items-center gap-3 rounded-2xl border p-4 text-left transition",
                selected === p.key
                  ? "border-clay bg-clay/5"
                  : "border-line bg-white hover:border-clay/40"
              )}
            >
              <p.icon className={clsx("h-5 w-5 shrink-0", selected === p.key ? "text-clay" : "text-ink/50")} />
              <span className="font-medium">{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="mt-10 rounded-3xl border border-line bg-cream-deep p-6 sm:p-8">
          <p className="font-display text-xl">Suggested next steps</p>
          <div className="mt-5 space-y-5">
            {nextSteps[selected].map((step) => (
              <div key={step.title} className="rounded-2xl bg-white p-5">
                <p className="font-semibold">{step.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{step.body}</p>
                {step.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-3">
                    {step.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-clay hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-ink/50">
            <Phone className="h-3.5 w-3.5" /> In the future, this flow can
            generate a pre-filled complaint with the POPS address and
            zoning details automatically.
          </p>
        </div>
      )}
    </div>
  );
}
