import { Check } from 'lucide-react';
import {
  BillingCycle,
  CurrencyCode,
  PricingPlan,
  convertAmount,
  formatCurrency,
} from '../data/pricing';

interface PricingCardProps {
  plan: PricingPlan;
  billing: BillingCycle;
  currency: CurrencyCode;
  seats: number;
  onSelectPlan: (planId: PricingPlan['id']) => void;
}

export function PricingCard({
  plan,
  billing,
  currency,
  seats,
  onSelectPlan,
}: PricingCardProps) {
  const unitUsd =
    billing === 'annual' ? plan.annualUsdPerMonth : plan.monthlyUsd;
  const monthlyUsdRaw = plan.monthlyUsd;

  const convertedUnit = convertAmount(unitUsd, currency);
  const convertedMonthly = convertAmount(monthlyUsdRaw, currency);

  const effectiveSeats = plan.perSeat ? seats : 1;
  const totalMonthly = convertedUnit * effectiveSeats;
  const annualBilledTotal = totalMonthly * 12;
  const annualSavings =
    billing === 'annual' && plan.perSeat
      ? (convertedMonthly - convertedUnit) * effectiveSeats * 12
      : 0;

  const isDark = plan.highlighted;

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl p-8 transition-transform duration-150 ease-out hover:-translate-y-0.5 ${
        isDark
          ? 'border border-slate-900 bg-slate-900 text-white'
          : 'border border-slate-200 bg-white text-slate-900'
      }`}
    >
      <div>
        {/* Card Header: Plan Title + Unboxed Kicker */}
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl font-semibold tracking-tight">
            {plan.name}
          </h2>
          {plan.kicker && (
            <span
              className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                isDark ? 'text-blue-400' : 'text-blue-600'
              }`}
            >
              {plan.kicker}
            </span>
          )}
        </div>

        <p
          className={`mt-2 text-sm leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {plan.description}
        </p>

        {/* Price Block */}
        <div className="mt-6">
          <div className="flex items-baseline gap-2">
            <span className="font-display tabular-nums text-4xl font-bold tracking-tight sm:text-5xl">
              {formatCurrency(convertedUnit, currency)}
            </span>
            <span
              className={`text-sm ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {plan.perSeat ? '/ member / mo' : '/ month'}
            </span>
          </div>

          {/* Dynamic Billing & Seat Summary */}
          <div
            className={`mt-2 min-h-[2.75rem] text-xs leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {plan.perSeat ? (
              <div className="space-y-0.5 tabular-nums">
                <p>
                  {seats > 1
                    ? `${seats} members: ${formatCurrency(totalMonthly, currency)}/mo`
                    : plan.maxSeatsNote}
                  {billing === 'annual'
                    ? ` · ${formatCurrency(annualBilledTotal, currency)} billed yearly`
                    : ' · Billed monthly'}
                </p>
                {annualSavings > 0 ? (
                  <p className={isDark ? 'text-blue-300' : 'text-blue-700'}>
                    Saving {formatCurrency(annualSavings, currency)} per year vs. monthly
                  </p>
                ) : (
                  <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                    Switch to annual billing to save 20%
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-0.5">
                <p>{plan.maxSeatsNote} · Free forever</p>
                {seats > 1 ? (
                  <p className="text-amber-700">
                    Solo plan covers 1 seat; select Pro or Scale for {seats} members.
                  </p>
                ) : (
                  <p className="text-slate-500">No credit card required</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => onSelectPlan(plan.id)}
          className={`mt-6 w-full rounded-lg px-5 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            isDark
              ? 'bg-blue-600 text-white hover:bg-blue-500'
              : 'border border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100'
          }`}
        >
          {plan.ctaLabel}
        </button>

        {/* Hairline Divider */}
        <div
          className={`my-6 border-t ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}
        />

        {/* Features List */}
        <div>
          <p
            className={`mb-4 text-xs font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Included in {plan.name}
          </p>
          <ul className="space-y-3">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm leading-snug">
                <Check
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isDark ? 'text-blue-400' : 'text-blue-600'
                  }`}
                  aria-hidden="true"
                />
                <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
