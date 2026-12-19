import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {FullMenu} from './components/FullMenu';
import {GalleryAndReviews} from './components/GalleryAndReviews';
import {Hero} from './components/Hero';
import {MobileStickyBar} from './components/MobileStickyBar';
import {Navbar} from './components/Navbar';
import {OrderLine, ReservationDrawer} from './components/ReservationDrawer';
import {SignatureDishes} from './components/SignatureDishes';
import {Story} from './components/Story';
import {TwoKitchens} from './components/TwoKitchens';
import {VisitUs} from './components/VisitUs';
import {DishItem} from './data/restaurant';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'reserve' | 'order'>('reserve');
  const [orderLines, setOrderLines] = useState<OrderLine[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Subtle fade-up observer honoring prefers-reduced-motion
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const targets = document.querySelectorAll('.reveal');

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.12, rootMargin: '0px 0px -30px 0px'},
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Auto-dismiss quiet order toast
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleOpenReserve = useCallback((mode: 'reserve' | 'order' = 'reserve') => {
    setDrawerMode(mode);
    setDrawerOpen(true);
  }, []);

  const handleAddDish = useCallback((dish: DishItem) => {
    setOrderLines((prev) => {
      const existing = prev.find((line) => line.dish.id === dish.id);
      if (existing) {
        return prev.map((line) =>
          line.dish.id === dish.id
            ? {...line, quantity: line.quantity + 1}
            : line,
        );
      }
      return [...prev, {dish, quantity: 1}];
    });
    setToast(`Added ${dish.name}`);
  }, []);

  const handleUpdateQty = useCallback((dishId: string, delta: number) => {
    setOrderLines((prev) =>
      prev
        .map((line) =>
          line.dish.id === dishId
            ? {...line, quantity: line.quantity + delta}
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const handleClearOrder = useCallback(() => {
    setOrderLines([]);
  }, []);

  const totalItems = orderLines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <div className="min-h-screen bg-charred text-ink-light">
      {/* Keyboard skip link */}
      <a
        href="#dishes"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-saffron focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-charred"
      >
        Skip to content
      </a>

      <Navbar orderCount={totalItems} onOpenReserve={handleOpenReserve} />

      <main>
        <Hero onOpenReserve={handleOpenReserve} />
        <SignatureDishes onAddDish={handleAddDish} />
        <TwoKitchens />
        <FullMenu
          onAddDish={handleAddDish}
          onOpenReserve={handleOpenReserve}
          orderCount={totalItems}
        />
        <Story />
        <GalleryAndReviews />
        <VisitUs onOpenReserve={handleOpenReserve} />
      </main>

      <Footer onOpenReserve={handleOpenReserve} />

      <MobileStickyBar />

      <ReservationDrawer
        open={drawerOpen}
        mode={drawerMode}
        onModeChange={setDrawerMode}
        onClose={() => setDrawerOpen(false)}
        orderLines={orderLines}
        onUpdateQty={handleUpdateQty}
        onClearOrder={handleClearOrder}
      />

      {/* Quiet confirmation toast when adding dishes */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-sm border border-spice-border bg-spice-dark/95 px-4 py-2.5 text-xs font-medium text-ink-light shadow-lg backdrop-blur-sm md:bottom-6"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => handleOpenReserve('order')}
            className="font-semibold text-saffron underline underline-offset-2 whitespace-nowrap"
          >
            View order
          </button>
        </div>
      )}
    </div>
  );
}
