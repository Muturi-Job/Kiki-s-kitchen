import {useRef, useState} from 'react';
import {Plus} from 'lucide-react';
import {DishItem, formatKes, FULL_MENU, MenuCategory} from '../data/restaurant';

const CATEGORIES: MenuCategory[] = ['Swahili', 'Somali', 'Drinks', 'Desserts'];

interface FullMenuProps {
  onAddDish: (dish: DishItem) => void;
  onOpenReserve: (mode?: 'reserve' | 'order') => void;
  orderCount: number;
}

export function FullMenu({onAddDish, onOpenReserve, orderCount}: FullMenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Swahili');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const items = FULL_MENU.filter((item) => item.cuisine === activeCategory);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CATEGORIES.length;
    if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = CATEGORIES.length - 1;

    if (nextIdx >= 0) {
      e.preventDefault();
      const nextCat = CATEGORIES[nextIdx];
      setActiveCategory(nextCat);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="menu"
      aria-labelledby="full-menu-heading"
      className="bg-cream text-ink"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="reveal flex flex-col gap-6 border-b border-cream-border pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-terracotta">
              Served fresh all day · 100% Halal kitchen
            </p>
            <h2
              id="full-menu-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink"
            >
              The full menu
            </h2>
          </div>

          {/* Interactive filter tabs with keyboard arrow support */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex w-full overflow-x-auto rounded-sm bg-cream-surface p-1 sm:w-auto"
          >
            {CATEGORIES.map((category, idx) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${category}`}
                  id={`tab-${category}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveCategory(category)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`min-h-[42px] flex-1 rounded-sm px-4 py-2 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 sm:flex-none sm:px-5 ${
                    selected
                      ? 'bg-terracotta text-cream'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean scannable two-column menu ledger */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory}`}
          aria-labelledby={`tab-${activeCategory}`}
          className="mt-8 grid gap-x-12 md:grid-cols-2"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between border-b border-cream-border py-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-ink sm:text-[20px]">
                    {item.name}
                  </h3>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-terracotta sm:text-[15px]">
                    {formatKes(item.priceKes)}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between gap-4">
                <span className="text-xs text-ink-muted">
                  {item.note ?? item.cuisine}
                </span>
                <button
                  type="button"
                  onClick={() => onAddDish(item)}
                  aria-label={`Add ${item.name} to order`}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-sm px-2.5 text-xs font-semibold text-ink transition-colors duration-200 hover:bg-cream-surface hover:text-terracotta whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-sm bg-cream-surface px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-sm text-ink-muted">
            Ordering for a family gathering, hospital ward team, or office lunch
            in Kitengela? We pack generous hot trays with 45 minutes’ notice.
          </p>
          <button
            type="button"
            onClick={() => onOpenReserve(orderCount > 0 ? 'order' : 'order')}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-terracotta px-5 py-2.5 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-terracotta-hover whitespace-nowrap shrink-0"
          >
            {orderCount > 0 ? `Review Order (${orderCount})` : 'Start an Order'}
          </button>
        </div>

        <p className="mt-4 text-xs text-ink-muted">
          Menu prices listed in Kenyan Shillings (KES) are indicative
          placeholders and include VAT. Please confirm daily specials by phone
          or WhatsApp.
        </p>
      </div>
    </section>
  );
}
