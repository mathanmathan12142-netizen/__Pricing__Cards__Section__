import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  BillingCycle,
  CurrencyCode,
  PRICING_PLANS,
  PlanId,
  convertAmount,
  formatCurrency,
} from '../data/pricing';

interface PlanModalProps {
  isOpen: boolean;
  selectedPlanId: PlanId;
  billing: BillingCycle;
  currency: CurrencyCode;
  seats: number;
  onSelectPlanId: (planId: PlanId) => void;
  onBillingChange: (cycle: BillingCycle) => void;
  onSeatsChange: (seats: number) => void;
  onClose: () => void;
}

export function PlanModal({
  isOpen,
  selectedPlanId,
  billing,
  currency,
  seats,
  onSelectPlanId,
  onBillingChange,
  onSeatsChange,
  onClose,
}: PlanModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setSubmitted(false);
    setError(null);
  }, [isOpen, selectedPlanId]);

  if (!isOpen) return null;

  const standardPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId);
  const isEnterprise = selectedPlanId === 'enterprise';
  const effectiveSeats = standardPlan?.perSeat ? seats : 1;
  const unitUsd = standardPlan
    ? billing === 'annual'
      ? standardPlan.annualUsdPerMonth
      : standardPlan.monthlyUsd
    : 0;
  const convertedUnit = convertAmount(unitUsd, currency);
  const monthlyTotal = convertedUnit * effectiveSeats;
  const annualTotal = monthlyTotal * 12;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = fullName.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="plan-modal-title"
              className="font-display text-xl font-bold tracking-tight text-slate-900"
            >
              {submitted
                ? isEnterprise
                  ? 'Quote request received'
                  : 'Workspace trial ready'
                : isEnterprise
                ? 'Request custom enterprise quote'
                : `Configure your ${standardPlan?.name} plan`}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {submitted
                ? `Confirmation details sent to ${email.trim()}.`
                : isEnterprise
                ? 'Share your team requirements and an account engineer will reply within one business day.'
                : 'No credit card required during the 14-day trial period.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Check className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>
                  {isEnterprise
                    ? 'Enterprise Custom Inquiry'
                    : `${standardPlan?.name} Plan (${billing === 'annual' ? 'Annual' : 'Monthly'})`}
                </span>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Contact</dt>
                  <dd className="font-medium text-slate-900">{fullName.trim()}</dd>
                </div>
                {company.trim() && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Organization</dt>
                    <dd className="font-medium text-slate-900">{company.trim()}</dd>
                  </div>
                )}
                {!isEnterprise && (
                  <>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Seats</dt>
                      <dd className="font-mono-tabular font-medium text-slate-900">
                        {effectiveSeats}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-slate-200 pt-2">
                      <dt className="text-slate-600">
                        {standardPlan?.monthlyUsd === 0
                          ? 'Plan rate'
                          : billing === 'annual'
                          ? 'Post-trial annual total'
                          : 'Post-trial monthly total'}
                      </dt>
                      <dd className="font-mono-tabular font-semibold text-slate-900">
                        {standardPlan?.monthlyUsd === 0
                          ? formatCurrency(0, currency)
                          : billing === 'annual'
                          ? `${formatCurrency(annualTotal, currency)} / yr`
                          : `${formatCurrency(monthlyTotal, currency)} / mo`}
                      </dd>
                    </div>
                  </>
                )}
              </dl>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            {/* Plan Selector */}
            <div>
              <span className="block text-xs font-medium text-slate-600">
                Selected plan
              </span>
              <div className="mt-2 grid grid-cols-4 gap-1.5 rounded-lg bg-slate-100 p-1">
                {(['starter', 'pro', 'scale', 'enterprise'] as PlanId[]).map(
                  (id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectPlanId(id)}
                      className={`rounded-md px-2 py-2 text-xs font-medium capitalize transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        selectedPlanId === id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {id}
                    </button>
                  )
                )}
              </div>
            </div>

            {!isEnterprise && standardPlan && (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onBillingChange(
                        billing === 'annual' ? 'monthly' : 'annual'
                      )
                    }
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap cursor-pointer"
                  >
                    {billing === 'annual'
                      ? 'Annual (Save 20%)'
                      : 'Monthly billing'}
                  </button>
                  {standardPlan.perSeat && (
                    <label className="flex items-center gap-1.5 text-xs text-slate-600">
                      <span>Seats:</span>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={seats}
                        onChange={(e) => {
                          const v = parseInt(e.target.value, 10);
                          if (!Number.isNaN(v)) {
                            onSeatsChange(Math.min(100, Math.max(1, v)));
                          }
                        }}
                        className="font-mono-tabular w-14 rounded-md border border-slate-300 bg-white px-2 py-1 text-center text-xs font-medium text-slate-900"
                      />
                    </label>
                  )}
                </div>
                <div className="text-right">
                  <span className="font-mono-tabular text-base font-bold text-slate-900">
                    {formatCurrency(monthlyTotal, currency)}
                  </span>
                  <span className="text-xs text-slate-600"> / mo</span>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-sm font-medium text-slate-700"
                >
                  Work email
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-company"
                  className="block text-sm font-medium text-slate-700"
                >
                  Organization name
                  <span className="ml-1 font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="checkout-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Northstar Systems"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {isEnterprise
                  ? 'Submit Quote Request'
                  : standardPlan?.monthlyUsd === 0
                  ? 'Create Free Account'
                  : 'Start 14-Day Trial'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
