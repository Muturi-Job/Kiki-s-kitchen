import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {buildWhatsAppUrl, RESTAURANT} from '../data/restaurant';

interface VisitUsProps {
  onOpenReserve: (mode?: 'reserve' | 'order') => void;
}

export function VisitUs({onOpenReserve}: VisitUsProps) {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-cream text-ink"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-medium text-terracotta">Visit us</p>
          <h2
            id="visit-heading"
            className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink"
          >
            Easy to find in Kitengela
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Located right next to Nairobi Women’s Hospital off Namanga Road—a
            calm, convenient stop for hospital visitors, staff on break, and
            families coming together for a slow meal.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact, Hours, and Practical Notes */}
          <div className="reveal flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="border-b border-cream-border pb-6">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {RESTAURANT.addressFull}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-b border-cream-border pb-6">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-1 h-5 w-5 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Opening hours
                    </h3>
                    <dl className="mt-2 space-y-1.5 text-sm">
                      {RESTAURANT.hours.map((row) => (
                        <div
                          key={row.days}
                          className="flex items-baseline justify-between gap-4"
                        >
                          <dt className="text-ink-muted">{row.days}</dt>
                          <dd className="shrink-0 font-medium tabular-nums text-ink">
                            {row.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              <div className="border-b border-cream-border pb-6">
                <h3 className="font-display text-lg font-semibold text-ink">
                  Parking &amp; accessibility
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink-muted">
                  <li>
                    Dedicated off-street customer parking adjacent to the
                    entrance.
                  </li>
                  <li>
                    Step-free ground-floor access suitable for wheelchairs and
                    strollers.
                  </li>
                  <li>
                    Quiet indoor corners and swift takeaway packing for hospital
                    staff and visitors.
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={RESTAURANT.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-terracotta px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-hover whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{RESTAURANT.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppUrl(RESTAURANT.whatsappDefaultMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-cardamom bg-transparent px-5 py-2.5 text-sm font-semibold text-cardamom transition-colors hover:bg-cardamom hover:text-cream whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenReserve('reserve')}
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-cream-border bg-cream-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink whitespace-nowrap shrink-0"
              >
                Book a Table
              </button>
            </div>
          </div>

          {/* Styled Embedded Map Placeholder for Kitengela / Nairobi Women's Hospital */}
          <div className="reveal flex flex-col lg:col-span-7">
            <div className="relative flex min-h-[340px] flex-1 flex-col justify-between overflow-hidden rounded-sm border border-cream-border bg-[#ebe1d0] p-6 sm:p-8">
              {/* Architectural vector street grid illustration */}
              <svg
                aria-hidden="true"
                viewBox="0 0 640 420"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
                preserveAspectRatio="xMidYMid slice"
              >
                <rect width="640" height="420" fill="#EAE0CE" />
                {/* Subtle city blocks */}
                <path
                  d="M0 90 H640 M0 190 H640 M0 300 H640 M120 0 V420 M270 0 V420 M450 0 V420 M560 0 V420"
                  stroke="#D6C6AC"
                  strokeWidth="1.5"
                />
                {/* Minor plots */}
                <rect x="145" y="108" width="102" height="62" rx="3" fill="#E0D2BC" />
                <rect x="295" y="110" width="132" height="60" rx="3" fill="#DFD1BA" />
                <rect x="295" y="212" width="132" height="68" rx="3" fill="#E0D2BC" />
                <rect x="470" y="212" width="74" height="68" rx="3" fill="#DFD1BA" />
                <rect x="145" y="212" width="102" height="68" rx="3" fill="#E0D2BC" />

                {/* Main Namanga Road artery */}
                <path
                  d="M-20 330 Q 190 250, 340 195 T 660 80"
                  fill="none"
                  stroke="#C7B293"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M-20 330 Q 190 250, 340 195 T 660 80"
                  fill="none"
                  stroke="#F7F1E6"
                  strokeWidth="2"
                  strokeDasharray="10 10"
                />

                {/* Access lane beside hospital */}
                <path
                  d="M352 190 L 385 268"
                  fill="none"
                  stroke="#C7B293"
                  strokeWidth="9"
                  strokeLinecap="round"
                />

                {/* Hospital landmark block */}
                <rect
                  x="306"
                  y="224"
                  width="66"
                  height="42"
                  rx="4"
                  fill="#D4C2A6"
                  stroke="#8F795F"
                  strokeWidth="1.2"
                />
                {/* Cross symbol */}
                <path
                  d="M339 235 V255 M329 245 H349"
                  stroke="#2F5134"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />

                {/* Restaurant marker pin */}
                <circle cx="400" cy="245" r="24" fill="#8F3418" fillOpacity="0.16" />
                <circle cx="400" cy="245" r="9" fill="#8F3418" />
                <circle cx="400" cy="245" r="3.5" fill="#F7F1E6" />
              </svg>

              {/* Legible map annotations */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="rounded-sm bg-cream/95 px-4 py-2.5 shadow-sm backdrop-blur-xs">
                  <p className="text-xs font-medium text-ink-muted">
                    Kitengela, Kajiado County
                  </p>
                  <p className="font-display text-base font-semibold text-ink">
                    Off Namanga Road
                  </p>
                </div>

                <span className="rounded-sm bg-cream/95 px-3 py-1.5 text-xs font-medium text-cardamom shadow-sm backdrop-blur-xs">
                  Next to Nairobi Women’s Hospital
                </span>
              </div>

              <div className="relative z-10 mt-auto flex flex-col gap-3 rounded-sm bg-cream/95 p-4 shadow-sm backdrop-blur-xs sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                  <p className="font-display text-lg font-semibold text-ink">
                    {RESTAURANT.name}
                  </p>
                  <p className="text-xs text-ink-muted sm:text-sm">
                    1-minute walk from Nairobi Women’s Hospital gate
                  </p>
                </div>

                <a
                  href={RESTAURANT.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta whitespace-nowrap shrink-0"
                >
                  <span>Open Directions</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-ink-muted">
              Illustrative map showing our location next to Nairobi Women’s
              Hospital. Tap “Open Directions” for live turn-by-turn navigation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
