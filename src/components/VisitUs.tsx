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
            Located next to Nairobi Women’s Hospital off Namanga Road, Kiki’s
            Kitchen is an easy stop for hospital visitors, staff, and families.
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

          <div className="reveal flex flex-col lg:col-span-7">
            <div className="min-h-[340px] flex-1 overflow-hidden rounded-sm border border-cream-border bg-cream-surface">
              <iframe
                src={RESTAURANT.mapEmbedHref}
                title={`Google Maps location for ${RESTAURANT.name}`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
              />
            </div>
            <div className="mt-2.5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-xs text-ink-muted">{RESTAURANT.addressFull}</p>
              <a
                href={RESTAURANT.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-hover"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
