import {MapPin, MessageCircle, Phone} from 'lucide-react';
import {buildWhatsAppUrl, RESTAURANT} from '../data/restaurant';

export function MobileStickyBar() {
  return (
    <nav
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-spice-border bg-charred/95 backdrop-blur-md pb-safe md:hidden"
    >
      <div className="grid h-14 grid-cols-3 divide-x divide-spice-border">
        <a
          href={RESTAURANT.phoneHref}
          className="flex min-h-[48px] items-center justify-center gap-2 text-xs font-semibold text-ink-light transition-colors active:bg-spice-elevated whitespace-nowrap"
        >
          <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={buildWhatsAppUrl(RESTAURANT.whatsappDefaultMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-2 text-xs font-semibold text-ink-light transition-colors active:bg-spice-elevated whitespace-nowrap"
        >
          <MessageCircle
            className="h-4 w-4 text-cardamom-light"
            aria-hidden="true"
          />
          <span>WhatsApp</span>
        </a>

        <a
          href={RESTAURANT.directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-2 text-xs font-semibold text-ink-light transition-colors active:bg-spice-elevated whitespace-nowrap"
        >
          <MapPin className="h-4 w-4 text-terracotta-soft" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </nav>
  );
}
