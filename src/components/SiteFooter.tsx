import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream-deep">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg">POPS Field Guide</p>
            <p className="mt-2 max-w-xs text-sm text-ink/70">
              A civic field guide to New York City&apos;s privately owned
              public spaces — starting with POPS, expanding to every place to
              sit.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink/50">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/map" className="hover:text-clay">Map + List</Link></li>
              <li><Link href="/guide" className="hover:text-clay">Design Guide</Link></li>
              <li><Link href="/report" className="hover:text-clay">Report an Issue</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink/50">
              Sources &amp; related tools
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="https://apops.mas.org/" target="_blank" rel="noreferrer" className="hover:text-clay">
                  APOPS (Municipal Art Society) ↗
                </a>
              </li>
              <li>
                <a href="https://capitalplanning.nyc.gov/pops" target="_blank" rel="noreferrer" className="hover:text-clay">
                  NYC Planning POPS Map ↗
                </a>
              </li>
              <li>
                <a href="https://portal.311.nyc.gov/" target="_blank" rel="noreferrer" className="hover:text-clay">
                  NYC 311 ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-xs text-ink/40">
          POPS Field Guide NYC is an independent civic project and is not
          affiliated with NYC Department of City Planning or APOPS. Sample
          data shown for MVP demonstration purposes.
        </p>
      </div>
    </footer>
  );
}
