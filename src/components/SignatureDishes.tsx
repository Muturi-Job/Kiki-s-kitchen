import {Plus} from 'lucide-react';
import {
  DishItem,
  formatKes,
  SIGNATURE_LEDGER_DISHES,
  SIGNATURE_PHOTO_DISHES,
} from '../data/restaurant';
import {GeometricDivider} from './GeometricDivider';
import {SafeImage} from './SafeImage';

interface SignatureDishesProps {
  onAddDish: (dish: DishItem) => void;
}

export function SignatureDishes({onAddDish}: SignatureDishesProps) {
  return (
    <section
      id="dishes"
      aria-labelledby="signature-heading"
      className="bg-cream text-ink"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="reveal flex flex-col gap-4 border-b border-cream-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-terracotta">
              From our charcoal grill and slow pots
            </p>
            <h2
              id="signature-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink"
            >
              Signature dishes
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Eight house favorites drawn from Lamu kitchens and Somali family
            tables. Prices shown in KES are guide menu prices.
          </p>
        </div>

        {/* Four photographed marquee dishes in an editorial 2-column grid */}
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {SIGNATURE_PHOTO_DISHES.map((dish, idx) => (
            <article
              key={dish.id}
              className="reveal group flex flex-col"
              style={{transitionDelay: `${idx * 60}ms`}}
            >
              <div className="overflow-hidden rounded-sm bg-cream-surface">
                <SafeImage
                  src={dish.image ?? ''}
                  alt={dish.alt ?? dish.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {dish.name}
                </h3>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-terracotta sm:text-base">
                  {formatKes(dish.priceKes)}
                </span>
              </div>

              <div className="mt-1.5 flex items-center gap-2 text-xs text-ink-muted">
                <span>{dish.cuisine}</span>
                {dish.note && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{dish.note}</span>
                  </>
                )}
              </div>

              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {dish.description}
              </p>

              <div className="mt-4 pt-1">
                <button
                  type="button"
                  onClick={() => onAddDish(dish)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-cream-border pb-1 text-sm font-semibold text-ink transition-colors duration-200 hover:border-terracotta hover:text-terracotta whitespace-nowrap shrink-0"
                >
                  <Plus className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>Add to order</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <GeometricDivider variant="light" className="my-14 sm:my-16" />

        {/* Four additional classic house dishes as an editorial ledger */}
        <div className="reveal">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Also poured &amp; plated daily
            </h3>
            <a
              href="#menu"
              className="text-sm font-semibold text-terracotta underline underline-offset-4 transition-colors hover:text-terracotta-hover whitespace-nowrap shrink-0"
            >
              See full menu
            </a>
          </div>

          <div className="grid gap-x-12 md:grid-cols-2">
            {SIGNATURE_LEDGER_DISHES.map((dish) => (
              <div
                key={dish.id}
                className="group flex flex-col justify-between border-b border-cream-border py-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-display text-lg font-semibold text-ink sm:text-xl">
                    {dish.name}
                  </h4>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-terracotta">
                    {formatKes(dish.priceKes)}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {dish.description}
                </p>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <span className="text-xs text-ink-muted">
                    {dish.cuisine}
                    {dish.note ? ` · ${dish.note}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddDish(dish)}
                    className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-ink transition-colors hover:text-terracotta whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
