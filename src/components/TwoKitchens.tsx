import {FULL_MENU, formatKes} from '../data/restaurant';
import {GeometricDivider} from './GeometricDivider';

const MENU_SECTIONS = [
  {
    category: 'Fries Corner',
    headline: 'Fries and quick bites',
    itemIds: [
      'fries-chips-mkorogo',
      'fries-chips-masala',
      'fries-nyc-chicken-rice',
      'fries-shawarma',
    ],
  },
  {
    category: 'Main Specials',
    headline: 'Biryani, pilau, and samaki',
    itemIds: [
      'special-chicken-biryani',
      'special-beef-biryani',
      'special-beef-pilau',
      'special-ugali-samaki',
    ],
  },
] as const;

export function TwoKitchens() {
  return (
    <section
      id="menu-highlights"
      aria-labelledby="menu-highlights-heading"
      className="relative bg-spice-dark text-ink-light"
    >
      <GeometricDivider variant="dark" />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="on-dark text-sm font-medium text-saffron">
            From the menu
          </p>
          <h2
            id="menu-highlights-heading"
            className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink-light"
          >
            Fries, mains, and more
          </h2>
          <p className="on-dark mt-4 text-sm leading-relaxed text-ink-light-muted sm:text-base">
            A few choices from Fries Corner and Main Specials. Browse the full
            menu for breakfast, milkshakes, and platters.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-2 lg:gap-12">
          {MENU_SECTIONS.map((section, index) => (
            <div
              key={section.category}
              className="reveal flex flex-col rounded-sm border border-spice-border bg-spice-elevated/70 p-6 sm:p-9"
              style={{transitionDelay: `${index * 80}ms`}}
            >
              <div className="border-b border-spice-border pb-4">
                <p className="font-display text-lg font-semibold text-saffron">
                  {section.category}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink-light sm:text-[26px]">
                  {section.headline}
                </h3>
              </div>

              <ul className="mt-2 divide-y divide-spice-border">
                {FULL_MENU.filter(
                  (item) =>
                    item.category === section.category &&
                    section.itemIds.some((id) => id === item.id),
                ).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm"
                  >
                    <span className="text-ink-light/90">{item.name}</span>
                    <span className="shrink-0 font-medium tabular-nums text-cardamom-light">
                      {formatKes(item.priceKes)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <a
          href="#menu"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-saffron px-5 py-2.5 text-sm font-semibold text-charred transition-colors hover:bg-saffron-hover"
        >
          View full menu
        </a>
      </div>

      <GeometricDivider variant="dark" />
    </section>
  );
}
