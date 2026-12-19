import {GeometricDivider} from './GeometricDivider';

const TRADITIONS = [
  {
    index: '01.',
    region: 'The Swahili Coast',
    greeting: 'Mapishi ya Pwani',
    headline: 'Coconut, tamarind & ember smoke',
    summary:
      'Shaped by monsoon trade winds between Lamu, Malindi, and Mombasa. Whole cloves, cinnamon bark, freshly grated coconut milk, and bright lime meet patient charcoal grilling.',
    highlights: [
      'First-press coconut milk pressed daily for maharagwe and samaki wa kupaka.',
      'Toasted whole spices ground before lunch for layered biryani and fragrant pilau.',
      'Flaky hand-rolled chapati and crisp viazi karai served alongside ukwaju chutney.',
    ],
    pantry: 'Cardamom · Cloves · Tamarind · Coconut · Fresh Lime',
  },
  {
    index: '02.',
    region: 'The Horn of Africa',
    greeting: 'Cuntada Soomaaliyeed',
    headline: 'Saffron rice, xawaash & warm flatbreads',
    summary:
      'Rooted in Somali generosity where a shared platter welcomes every guest at the table. Aromatic cumin, coriander, fenugreek, and sweet caramelized onions anchor every pot.',
    highlights: [
      'Bariis iskukaris finished with golden raisins, roasted bone-in lamb, and ripe banana.',
      'Tender beef and camel meat seared quickly in cast iron for rich, fragrant suqaar.',
      'Soft fermented canjeero, spicy green basbaas, and slow-simmered cardamom shaah.',
    ],
    pantry: 'Xawaash · Saffron · Cumin · Coriander · Green Chili',
  },
] as const;

export function TwoKitchens() {
  return (
    <section
      aria-labelledby="two-kitchens-heading"
      className="relative bg-spice-dark text-ink-light"
    >
      <GeometricDivider variant="dark" />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="on-dark text-sm font-medium text-saffron">
            Two kitchens, one table
          </p>
          <h2
            id="two-kitchens-heading"
            className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink-light"
          >
            Where coastal spice meets Somali heritage
          </h2>
          <p className="on-dark mt-4 text-sm leading-relaxed text-ink-light-muted sm:text-base">
            Our kitchen honors both traditions without blending away what makes
            each unmistakable—two distinct spice shelves, cooked side by side
            and served warm in the middle of the table.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-2 lg:gap-12">
          {TRADITIONS.map((tradition, idx) => (
            <div
              key={tradition.region}
              className="reveal flex flex-col justify-between rounded-sm border border-spice-border bg-spice-elevated/70 p-6 sm:p-9"
              style={{transitionDelay: `${idx * 80}ms`}}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-spice-border pb-4">
                  <span className="font-display text-lg font-semibold text-saffron">
                    {tradition.index} {tradition.region}
                  </span>
                  <span className="font-display text-sm italic text-ink-light-muted">
                    {tradition.greeting}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold leading-snug text-ink-light sm:text-[26px]">
                  {tradition.headline}
                </h3>

                <p className="on-dark mt-3 text-sm leading-relaxed text-ink-light-muted sm:text-[15px]">
                  {tradition.summary}
                </p>

                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink-light/90">
                  {tradition.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-saffron"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-8 border-t border-spice-border pt-4 text-xs text-cardamom-light sm:text-[13px]">
                {tradition.pantry}
              </p>
            </div>
          ))}
        </div>
      </div>

      <GeometricDivider variant="dark" />
    </section>
  );
}
