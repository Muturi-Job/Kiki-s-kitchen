import {ASSETS} from '../data/restaurant';
import {SafeImage} from './SafeImage';

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-t border-cream-border bg-cream-surface text-ink"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="reveal lg:col-span-5">
            <div className="overflow-hidden rounded-sm bg-spice-dark lg:h-full">
              <SafeImage
                src={ASSETS.ambience}
                alt="Warm interior of Kiki's Kitchen in Kitengela featuring a carved dark Lamu archway, glowing brass pendant lanterns, woven Somali wall baskets, and wooden communal tables."
                className="aspect-[3/4] h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="reveal flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-terracotta">Our story</p>
            <h2
              id="story-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink"
            >
              A warm table beside a busy road
            </h2>

            <div className="mt-6 space-y-5 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              <p>
                Kiki’s Kitchen began with a simple memory: coastal Sundays
                around a pot of cardamom-scented pilau, and late evenings at
                a Somali neighbor’s house where a kettle of spiced shaah was
                always waiting by the door. When we opened in Kitengela, right
                beside Nairobi Women’s Hospital, we wanted that same ease to
                greet everyone who stepped inside.
              </p>
              <p>
                Every morning starts before dawn—toasting whole cumin, cloves,
                and cinnamon bark, fermenting fresh canjeero batter, and
                pressing coconut milk by hand. We never rush a pot of biryani
                or hurry a skewer off the embers.
              </p>
              <p>
                Whether you are gathering the family for Sunday lunch, stepping
                out between hospital visits for something grounding and warm,
                or picking up dinner after a late shift, you are always welcome
                at our table.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-cream-border pt-7 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-semibold text-ink tabular-nums">
                  7:00 AM
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Fresh canjeero, mahamri &amp; spiced shaah daily
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-ink">
                  100% Halal
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Whole spices roasted in-house every morning
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-ink">
                  Step-free
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Calm seating next to Nairobi Women’s Hospital
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
