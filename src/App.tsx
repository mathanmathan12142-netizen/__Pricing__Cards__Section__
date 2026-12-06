import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BillingCycle,
  CurrencyCode,
  PRICING_PLANS,
  PlanId,
} from './data/pricing';
import { Navbar } from './components/Navbar';
import { PricingControls } from './components/PricingControls';
import { PricingCard } from './components/PricingCard';
import { ComparisonTable } from './components/ComparisonTable';
import { FaqSection } from './components/FaqSection';
import { PlanModal } from './components/PlanModal';

export default function App() {
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [seats, setSeats] = useState<number>(3);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>('pro');

  const openPlanModal = (planId: PlanId) => {
    setSelectedPlanId(planId);
    setModalOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onStartTrial={() => openPlanModal('pro')} />

      <main className="pb-24">
        {/* Hero & Pricing Section Header */}
        <section id="plans" className="mx-auto max-w-6xl px-6 pt-16 sm:pt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-blue-600">
              Pricing &amp; Plans · 14-day trial included
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
              Predictable pricing for teams of every size
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Start free on solo projects, or scale across engineering and design teams with transparent per-member billing and zero hidden fees.
            </p>
          </div>

          {/* Interactive Billing, Seat, and Currency Controls */}
          <PricingControls
            billing={billing}
            onBillingChange={setBilling}
            currency={currency}
            onCurrencyChange={setCurrency}
            seats={seats}
            onSeatsChange={setSeats}
          />

          {/* Responsive 3-Column Pricing Cards Grid */}
          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {PRICING_PLANS.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                billing={billing}
                currency={currency}
                seats={seats}
                onSelectPlan={(id) => openPlanModal(id)}
              />
            ))}
          </div>

          {/* Enterprise Custom Banner */}
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-baseline gap-2">
                <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900">
                  Enterprise Custom
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  · 50+ seats · Dedicated infrastructure
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Single-tenant deployment, custom MSA and DPA legal agreements, HIPAA readiness, and 24/7 phone escalation for regulated organizations.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openPlanModal('enterprise')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-medium text-slate-900 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Feature Comparison Matrix */}
        <ComparisonTable onSelectPlan={(id) => openPlanModal(id)} />

        {/* FAQ Accordion */}
        <FaqSection />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold text-slate-900">Forma</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Forma Systems Inc.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#plans"
              className="hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Plans
            </a>
            <a
              href="#compare"
              className="hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Specifications
            </a>
            <a
              href="#faq"
              className="hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Billing FAQ
            </a>
            <button
              type="button"
              onClick={() => openPlanModal('enterprise')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </footer>

      <PlanModal
        isOpen={modalOpen}
        selectedPlanId={selectedPlanId}
        billing={billing}
        currency={currency}
        seats={seats}
        onSelectPlanId={setSelectedPlanId}
        onBillingChange={setBilling}
        onSeatsChange={setSeats}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
