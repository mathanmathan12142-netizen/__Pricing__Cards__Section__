import { Minus, Plus } from 'lucide-react';
import {
  BillingCycle,
  CURRENCIES,
  CurrencyCode,
} from '../data/pricing';

interface PricingControlsProps {
  billing: BillingCycle;
  onBillingChange: (cycle: BillingCycle) => void;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  seats: number;
  onSeatsChange: (seats: number) => void;
}

export function PricingControls({
  billing,
  onBillingChange,
  currency,
  onCurrencyChange,
  seats,
  onSeatsChange,
}: PricingControlsProps) {
  const currencyCodes: CurrencyCode[] = ['USD', 'EUR', 'GBP'];

  return (
    <div
      id="estimator"
      className="mx-auto mt-10 flex max-w-6xl flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6"
    >
      {/* Billing Cycle Segmented Control */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-slate-600 whitespace-nowrap shrink-0">
          Billing cycle
        </span>
        <div
          role="group"
          aria-label="Billing cycle"
          className="inline-flex items-center rounded-lg bg-slate-100 p-1"
        >
          <button
            type="button"
            onClick={() => onBillingChange('monthly')}
            aria-pressed={billing === 'monthly'}
            className={`rounded-md px-3.5 py-2 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              billing === 'monthly'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => onBillingChange('annual')}
            aria-pressed={billing === 'annual'}
            className={`rounded-md px-3.5 py-2 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              billing === 'annual'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Annual (Save 20%)
          </button>
        </div>
      </div>

      {/* Team Seat Stepper & Currency Switcher */}
      <div className="flex flex-wrap items-center gap-6">
        {/* Seat Stepper */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="seat-count-input"
            className="text-sm font-medium text-slate-600 whitespace-nowrap shrink-0"
          >
            Team seats
          </label>
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50">
            <button
              type="button"
              onClick={() => onSeatsChange(Math.max(1, seats - 1))}
              disabled={seats <= 1}
              aria-label="Decrease team seats"
              className="flex h-10 w-10 items-center justify-center text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 rounded-l-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              id="seat-count-input"
              type="number"
              min={1}
              max={100}
              value={seats}
              onChange={(e) => {
                const parsed = parseInt(e.target.value, 10);
                if (Number.isNaN(parsed)) {
                  onSeatsChange(1);
                } else {
                  onSeatsChange(Math.min(100, Math.max(1, parsed)));
                }
              }}
              aria-label="Number of team seats"
              className="font-mono-tabular h-10 w-14 border-x border-slate-200 bg-white text-center text-sm font-medium text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
            <button
              type="button"
              onClick={() => onSeatsChange(Math.min(100, seats + 1))}
              disabled={seats >= 100}
              aria-label="Increase team seats"
              className="flex h-10 w-10 items-center justify-center text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 rounded-r-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Currency Switcher */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-600 whitespace-nowrap shrink-0">
            Currency
          </span>
          <div
            role="group"
            aria-label="Select currency"
            className="inline-flex items-center rounded-lg bg-slate-100 p-1"
          >
            {currencyCodes.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onCurrencyChange(code)}
                aria-pressed={currency === code}
                className={`rounded-md px-3 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  currency === code
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {CURRENCIES[code].code} {CURRENCIES[code].symbol}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
