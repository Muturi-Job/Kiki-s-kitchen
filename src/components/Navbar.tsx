import {useEffect, useState} from 'react';
import {ASSETS, RESTAURANT} from '../data/restaurant';

interface NavbarProps {
  orderCount: number;
  onOpenReserve: (mode?: 'reserve' | 'order') => void;
}

const NAV_LINKS = [
  {label: 'Highlights', href: '#dishes'},
  {label: 'Menu', href: '#menu'},
  {label: 'Inside', href: '#gallery'},
  {label: 'Visit', href: '#visit'},
] as const;

export function Navbar({orderCount, onOpenReserve}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-charred/95 backdrop-blur-md border-b border-spice-border/80'
          : 'bg-gradient-to-b from-charred/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <a
          href="#top"
          aria-label={`${RESTAURANT.name} home`}
          className="flex shrink-0 items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-ink-light whitespace-nowrap sm:text-xl"
        >
          <img
            src={ASSETS.logo}
            alt=""
            className="h-10 w-10 rounded-full bg-white object-cover ring-2 ring-saffron/70 sm:h-12 sm:w-12"
          />
          <span>{RESTAURANT.name}</span>
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-ink-light-muted transition-colors duration-200 hover:text-ink-light whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-saffron transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <button
          type="button"
          onClick={() => onOpenReserve(orderCount > 0 ? 'order' : 'reserve')}
          className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-saffron px-4 py-2 text-xs font-semibold text-charred transition-colors duration-200 hover:bg-saffron-hover whitespace-nowrap shrink-0 sm:min-h-[42px] sm:px-5 sm:text-sm"
        >
          {orderCount > 0 ? `Order (${orderCount})` : 'Reserve a Table'}
        </button>
      </div>
    </header>
  );
}
