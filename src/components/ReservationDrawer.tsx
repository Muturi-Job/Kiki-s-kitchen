import {useEffect, useMemo, useState} from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DishItem,
  formatKes,
  RESTAURANT,
} from '../data/restaurant';

export interface OrderLine {
  dish: DishItem;
  quantity: number;
}

interface ReservationDrawerProps {
  open: boolean;
  mode: 'reserve' | 'order';
  onModeChange: (mode: 'reserve' | 'order') => void;
  onClose: () => void;
  orderLines: OrderLine[];
  onUpdateQty: (dishId: string, delta: number) => void;
  onClearOrder: () => void;
}

export function ReservationDrawer({
  open,
  mode,
  onModeChange,
  onClose,
  orderLines,
  onUpdateQty,
  onClearOrder,
}: ReservationDrawerProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('19:00');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setError('');
      setSubmittedMsg(null);
    }
  }, [open, mode]);

  const subtotal = useMemo(
    () =>
      orderLines.reduce(
        (sum, line) => sum + line.dish.priceKes * line.quantity,
        0,
      ),
    [orderLines],
  );

  if (!open) return null;

  const composeMessage = () => {
    if (mode === 'reserve') {
      return [
        `Hello ${RESTAURANT.name}, I'd like to reserve a table.`,
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim()}`,
        `Guests: ${guests}`,
        `Date: ${date} at ${time}`,
        notes.trim() ? `Notes: ${notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    const lines = orderLines.map(
      (l) => `- ${l.quantity}x ${l.dish.name} (${formatKes(l.dish.priceKes * l.quantity)})`,
    );
    return [
      `Hello ${RESTAURANT.name}, I'd like to place a ${fulfillment} order.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      lines.length > 0 ? 'Items:\n' + lines.join('\n') : 'Items: (Please confirm availability)',
      subtotal > 0 ? `Guide Total: ${formatKes(subtotal)}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name so our host can prepare for you.');
      return;
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (cleanPhone.length < 9) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    setError('');
    setSubmittedMsg(composeMessage());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charred/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-cream-border px-5 py-4 sm:px-6">
          <h2
            id="drawer-heading"
            className="font-display text-2xl font-semibold text-ink"
          >
            {mode === 'reserve' ? 'Reserve a Table' : 'Order from Kiki’s'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-cream-surface hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mode switcher */}
        <div className="border-b border-cream-border px-5 py-3 sm:px-6">
          <div className="grid grid-cols-2 gap-1 rounded-sm bg-cream-surface p-1">
            <button
              type="button"
              onClick={() => onModeChange('reserve')}
              className={`min-h-[42px] rounded-sm text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                mode === 'reserve'
                  ? 'bg-terracotta text-cream'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Reserve Table
            </button>
            <button
              type="button"
              onClick={() => onModeChange('order')}
              className={`min-h-[42px] rounded-sm text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                mode === 'order'
                  ? 'bg-terracotta text-cream'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Order ({orderLines.reduce((n, l) => n + l.quantity, 0)})
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {submittedMsg ? (
            <div className="flex flex-col items-start gap-4 py-4">
              <CheckCircle2
                className="h-9 w-9 text-cardamom"
                aria-hidden="true"
              />
              <h3 className="font-display text-2xl font-semibold text-ink">
                Ready to send via WhatsApp
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                Tap below to send your{' '}
                {mode === 'reserve' ? 'table reservation' : 'order details'}{' '}
                directly to our Kitengela desk for instant confirmation.
              </p>

              <pre className="w-full whitespace-pre-wrap rounded-sm border border-cream-border bg-cream-surface p-4 font-sans text-xs leading-relaxed text-ink">
                {submittedMsg}
              </pre>

              <a
                href={buildWhatsAppUrl(submittedMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-cardamom px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cardamom/90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>

              <a
                href={RESTAURANT.phoneHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-cream-border text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Or call {RESTAURANT.phoneDisplay}
              </a>

              <button
                type="button"
                onClick={() => {
                  setSubmittedMsg(null);
                  if (mode === 'order') onClearOrder();
                  onClose();
                }}
                className="mt-2 self-center text-xs font-medium text-ink-muted underline underline-offset-4 hover:text-ink"
              >
                Done &amp; close
              </button>
            </div>
          ) : (
            <form id="kitchen-inquiry-form" onSubmit={handleSubmit} className="space-y-5">
              {/* Order line items when in order mode */}
              {mode === 'order' && (
                <div className="space-y-3 border-b border-cream-border pb-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-ink">
                      Selected dishes
                    </h3>
                    {orderLines.length > 0 && (
                      <button
                        type="button"
                        onClick={onClearOrder}
                        className="text-xs font-medium text-ink-muted underline underline-offset-4 hover:text-terracotta"
                      >
                        Clear all
                      </button>
                    )}
                  </div>

                  {orderLines.length === 0 ? (
                    <p className="rounded-sm bg-cream-surface p-4 text-xs leading-relaxed text-ink-muted">
                      No dishes selected yet. You can add items from the menu or
                      write what you would like in the notes box below.
                    </p>
                  ) : (
                    <ul className="divide-y divide-cream-border">
                      {orderLines.map((line) => (
                        <li
                          key={line.dish.id}
                          className="flex items-center justify-between gap-3 py-3"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-ink">
                              {line.dish.name}
                            </p>
                            <p className="text-xs tabular-nums text-ink-muted">
                              {formatKes(line.dish.priceKes * line.quantity)}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${line.dish.name}`}
                              onClick={() => onUpdateQty(line.dish.id, -1)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-cream-border bg-cream-surface text-ink hover:border-terracotta"
                            >
                              {line.quantity === 1 ? (
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </button>
                            <span className="w-6 text-center text-sm font-semibold tabular-nums">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${line.dish.name}`}
                              onClick={() => onUpdateQty(line.dish.id, 1)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-cream-border bg-cream-surface text-ink hover:border-terracotta"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {subtotal > 0 && (
                    <div className="flex items-baseline justify-between pt-2 text-sm">
                      <span className="text-ink-muted">Guide subtotal</span>
                      <span className="font-semibold tabular-nums text-terracotta">
                        {formatKes(subtotal)}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`min-h-[42px] rounded-sm border px-3 text-xs font-semibold transition-colors ${
                        fulfillment === 'pickup'
                          ? 'border-ink bg-ink text-cream'
                          : 'border-cream-border bg-cream-surface text-ink'
                      }`}
                    >
                      Quick Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`min-h-[42px] rounded-sm border px-3 text-xs font-semibold transition-colors ${
                        fulfillment === 'delivery'
                          ? 'border-ink bg-ink text-cream'
                          : 'border-cream-border bg-cream-surface text-ink'
                      }`}
                    >
                      Nearby Delivery
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-xs font-semibold text-ink"
                >
                  Your name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Halima Mohamed"
                  className="mt-1.5 min-h-[46px] w-full rounded-sm border border-cream-border bg-white/75 px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-terracotta focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="guest-phone"
                  className="block text-xs font-semibold text-ink"
                >
                  Phone / WhatsApp number
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0712 345 678"
                  className="mt-1.5 min-h-[46px] w-full rounded-sm border border-cream-border bg-white/75 px-3.5 text-sm tabular-nums text-ink placeholder:text-ink-muted/60 focus:border-terracotta focus:outline-none"
                />
              </div>

              {mode === 'reserve' && (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="guest-count"
                      className="block text-xs font-semibold text-ink"
                    >
                      Guests
                    </label>
                    <select
                      id="guest-count"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="mt-1.5 min-h-[46px] w-full rounded-sm border border-cream-border bg-white/75 px-2.5 text-sm tabular-nums text-ink focus:border-terracotta focus:outline-none"
                    >
                      {['1', '2', '3', '4', '5', '6', '8+'].map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2 grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="reserve-date"
                        className="block text-xs font-semibold text-ink"
                      >
                        Date
                      </label>
                      <input
                        id="reserve-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 min-h-[46px] w-full rounded-sm border border-cream-border bg-white/75 px-2 text-xs tabular-nums text-ink focus:border-terracotta focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="reserve-time"
                        className="block text-xs font-semibold text-ink"
                      >
                        Time
                      </label>
                      <input
                        id="reserve-time"
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="mt-1.5 min-h-[46px] w-full rounded-sm border border-cream-border bg-white/75 px-2 text-xs tabular-nums text-ink focus:border-terracotta focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="guest-notes"
                  className="block text-xs font-semibold text-ink"
                >
                  {mode === 'reserve'
                    ? 'Seating or dietary notes (optional)'
                    : 'Spice level, ward/gate drop-off, or extra items'}
                </label>
                <textarea
                  id="guest-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    mode === 'reserve'
                      ? 'e.g. Ground-floor table near entrance, child seat.'
                      : 'e.g. Mild basbaas on the side, call at hospital gate.'
                  }
                  className="mt-1.5 w-full rounded-sm border border-cream-border bg-white/75 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-terracotta focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-terracotta">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Sticky submit footer */}
        {!submittedMsg && (
          <div className="border-t border-cream-border bg-cream px-5 py-4 pb-safe sm:px-6">
            <button
              type="submit"
              form="kitchen-inquiry-form"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-terracotta px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-hover"
            >
              {mode === 'reserve' ? 'Prepare Reservation' : 'Continue to WhatsApp'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
