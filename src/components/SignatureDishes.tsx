import {Plus} from 'lucide-react';
import {DishItem, formatKes, SIGNATURE_DISHES} from '../data/restaurant';
import {GeometricDivider} from './GeometricDivider';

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
              A look at what's on our menu
            </p>
            <h2
              id="signature-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink"
            >
              Menu highlights
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            A selection of dishes and prices from the current Kiki's Kitchen
            menu.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="reveal flex flex-col rounded-sm border border-cream-border bg-cream-surface/50 p-5"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-terracotta">
                {dish.category}
              </span>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {dish.name}
                </h3>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-terracotta">
                  {formatKes(dish.priceKes)}
                </span>
              </div>
              {dish.description && (
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {dish.description}
                </p>
              )}
              <div className="mt-auto pt-4">
                <button
                  type="button"
                  onClick={() => onAddDish(dish)}
                  className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-ink transition-colors duration-200 hover:text-terracotta whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <GeometricDivider variant="light" className="my-14 sm:my-16" />

        <div className="reveal">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Browse everything
            </h3>
            <a
              href="#menu"
              className="text-sm font-semibold text-terracotta underline underline-offset-4 transition-colors hover:text-terracotta-hover whitespace-nowrap shrink-0"
            >
              See full menu
            </a>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-ink-muted">
            Explore all available choices, browse by category, and add items to
            your WhatsApp order.
          </p>
        </div>
      </div>
    </section>
  );
}
