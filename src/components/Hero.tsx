import {useEffect, useRef} from 'react';
import {ArrowDown, MessageCircle, Phone} from 'lucide-react';
import {ASSETS, buildWhatsAppUrl, RESTAURANT} from '../data/restaurant';
import {SafeImage} from './SafeImage';

interface HeroProps {
  onOpenReserve: (mode?: 'reserve' | 'order') => void;
}

export function Hero({onOpenReserve}: HeroProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        if (bgRef.current) {
          const offset = Math.min(window.scrollY * 0.18, 120);
          bgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
        }
        rafId = 0;
      });
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="top"
      aria-label="Kiki's Kitchen introduction"
      className="relative isolate flex min-h-[92svh] w-full items-end overflow-hidden bg-charred pt-20 pb-14 sm:min-h-[88svh] sm:items-center sm:pt-28 sm:pb-20 lg:min-h-[94svh]"
    >
      {/* Background photograph with gentle scroll parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -z-20 will-change-transform"
        style={{transform: 'translate3d(0, 0, 0) scale(1.06)'}}
      >
        <SafeImage
          src={ASSETS.hero}
          alt="A generous Swahili and Somali feast at Kiki's Kitchen with steaming saffron biryani, charcoal-grilled mishkaki skewers, golden coconut fish curry, flaky chapati, cardamom pods, and candlelight on a dark wood table."
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
        />
      </div>

      {/* Measured contrast scrim protecting legibility across all screen sizes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-charred via-charred/80 to-charred/35 sm:bg-gradient-to-r sm:from-charred/95 sm:via-charred/72 sm:to-charred/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-charred to-transparent"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="on-dark text-sm font-medium text-saffron">
            {RESTAURANT.welcomeLine}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.45rem,5.2vw,4.35rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-ink-light">
            Coast to Horn,
            <span className="block italic font-normal text-cream">
              on one table.
            </span>
          </h1>

          <p className="on-dark mt-5 max-w-lg text-base leading-relaxed text-ink-light-muted sm:text-[17px]">
            Charcoal smoke, green cardamom, pressed coconut, and slow-simmered
            saffron rice. Authentic Swahili and Somali cooking in Kitengela,
            right next to Nairobi Women’s Hospital.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenReserve('reserve')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-saffron px-6 py-3 text-sm font-semibold text-charred transition-colors duration-200 hover:bg-saffron-hover whitespace-nowrap shrink-0"
            >
              Order / Reserve a Table
            </button>

            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-ink-light/30 bg-charred/40 px-6 py-3 text-sm font-medium text-ink-light backdrop-blur-xs transition-colors duration-200 hover:border-saffron hover:text-saffron whitespace-nowrap shrink-0"
            >
              <span>View Menu</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Direct quick actions for mobile and desktop guests */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-spice-border/80 pt-5 text-sm text-ink-light-muted">
            <a
              href={RESTAURANT.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 transition-colors duration-200 hover:text-saffron whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
              <span className="tabular-nums">{RESTAURANT.phoneDisplay}</span>
            </a>

            <span aria-hidden="true" className="hidden text-spice-border sm:inline">
              ·
            </span>

            <a
              href={buildWhatsAppUrl(RESTAURANT.whatsappDefaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 transition-colors duration-200 hover:text-cardamom-light whitespace-nowrap shrink-0"
            >
              <MessageCircle
                className="h-4 w-4 text-cardamom-light"
                aria-hidden="true"
              />
              <span>WhatsApp Order</span>
            </a>

            <span aria-hidden="true" className="hidden text-spice-border sm:inline">
              ·
            </span>

            <span className="text-xs text-ink-light-muted sm:text-sm">
              Open daily 7:00 AM – 10:00 PM
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
