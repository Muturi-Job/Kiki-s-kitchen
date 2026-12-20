import {buildWhatsAppUrl, RESTAURANT} from '../data/restaurant';
import {GeometricDivider} from './GeometricDivider';

interface FooterProps {
  onOpenReserve: (mode?: 'reserve' | 'order') => void;
}

export function Footer({onOpenReserve}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charred pb-20 text-ink-light md:pb-0">
      <GeometricDivider variant="dark" />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Final conversion prompt */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-spice-border pb-12 md:flex-row md:items-end">
          <div className="max-w-lg">
            <p className="on-dark font-display text-2xl font-semibold text-ink-light sm:text-3xl">
              Your table is warm and waiting.
            </p>
            <p className="on-dark mt-2 text-sm leading-relaxed text-ink-light-muted">
              Reserve for family dinner, group platters, or call ahead so your
              takeaway is packed hot when you step outside.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenReserve('reserve')}
            className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-saffron px-6 py-3 text-sm font-semibold text-charred transition-colors hover:bg-saffron-hover whitespace-nowrap shrink-0"
          >
            Reserve a Table
          </button>
        </div>

        {/* Links, socials, and contact */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#top"
              className="font-display text-2xl font-semibold text-ink-light"
            >
              {RESTAURANT.name}
            </a>
            <p className="on-dark mt-2 text-sm leading-relaxed text-ink-light-muted">
              {RESTAURANT.tagline}
              <br />
              {RESTAURANT.addressShort}.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-saffron">Explore</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-light-muted">
              <li>
                <a href="#dishes" className="transition-colors hover:text-ink-light">
                  Menu Highlights
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-ink-light">
                  Full Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-ink-light">
                  Inside the Restaurant
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-ink-light">
                  Guest Reviews
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-saffron">Contact</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-light-muted">
              <li>
                <a
                  href={RESTAURANT.phoneHref}
                  className="tabular-nums transition-colors hover:text-ink-light"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(RESTAURANT.whatsappDefaultMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink-light"
                >
                  WhatsApp Orders
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="transition-colors hover:text-ink-light"
                >
                  {RESTAURANT.email}
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink-light"
                >
                  Directions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-saffron">Follow</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-light-muted">
              {RESTAURANT.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-ink-light"
                  >
                    {social.label} · {social.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-spice-border pt-6 text-xs text-ink-light-muted sm:flex-row">
          <p>
            © {year} {RESTAURANT.name}, Kitengela. All rights reserved.
          </p>
          <p>100% Halal Kitchen · Cash, M-Pesa &amp; Card accepted</p>
        </div>
      </div>
    </footer>
  );
}
