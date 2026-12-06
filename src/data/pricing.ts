export type BillingCycle = 'monthly' | 'annual';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export type PlanId = 'starter' | 'pro' | 'scale' | 'enterprise';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, label: 'GBP (£)' },
};

export interface PricingPlan {
  id: Exclude<PlanId, 'enterprise'>;
  name: string;
  kicker?: string;
  description: string;
  monthlyUsd: number;
  annualUsdPerMonth: number;
  perSeat: boolean;
  maxSeatsNote: string;
  ctaLabel: string;
  highlighted: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For solo builders, freelancers, and early prototypes.',
    monthlyUsd: 0,
    annualUsdPerMonth: 0,
    perSeat: false,
    maxSeatsNote: '1 member included',
    ctaLabel: 'Create Free Account',
    highlighted: false,
    features: [
      '3 active workspaces',
      '10 GB encrypted asset storage',
      '30-day version history',
      'Standard SVG, PNG & JSON exports',
      'Community forum support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    kicker: 'Recommended',
    description: 'For product and engineering teams shipping weekly releases.',
    monthlyUsd: 29,
    annualUsdPerMonth: 23,
    perSeat: true,
    maxSeatsNote: 'Per member, billed together',
    ctaLabel: 'Start 14-Day Free Trial',
    highlighted: true,
    features: [
      'Unlimited active workspaces',
      '250 GB encrypted asset storage',
      '1-year version history & branch diffs',
      'Shared token & component libraries',
      'Automated CI/CD webhook triggers',
      'Priority email & live chat support',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    description: 'For multi-team organizations requiring security governance.',
    monthlyUsd: 69,
    annualUsdPerMonth: 55,
    perSeat: true,
    maxSeatsNote: 'Per member, volume discounts at 25+',
    ctaLabel: 'Start 14-Day Free Trial',
    highlighted: false,
    features: [
      'Everything in Pro, plus:',
      '2 TB storage with EU/US data residency',
      'Unlimited history & immutable audit logs',
      'SAML 2.0 SSO & SCIM directory sync',
      'Granular role-based access controls',
      'Dedicated onboarding & 99.95% uptime SLA',
    ],
  },
];

export type FeatureCategory = 'All' | 'Workspace' | 'Collaboration' | 'Security' | 'Support';

export type ComparisonValue = boolean | string;

export interface ComparisonRow {
  id: string;
  category: Exclude<FeatureCategory, 'All'>;
  feature: string;
  detail: string;
  starter: ComparisonValue;
  pro: ComparisonValue;
  scale: ComparisonValue;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'workspaces',
    category: 'Workspace',
    feature: 'Active workspaces',
    detail: 'Isolated environments for separate products or clients',
    starter: 'Up to 3',
    pro: 'Unlimited',
    scale: 'Unlimited',
  },
  {
    id: 'storage',
    category: 'Workspace',
    feature: 'Encrypted asset storage',
    detail: 'AES-256 at rest for design specs, builds, and media',
    starter: '10 GB',
    pro: '250 GB',
    scale: '2 TB',
  },
  {
    id: 'history',
    category: 'Workspace',
    feature: 'Version history retention',
    detail: 'Restore snapshots or inspect point-in-time diffs',
    starter: '30 days',
    pro: '1 year',
    scale: 'Unlimited',
  },
  {
    id: 'api-calls',
    category: 'Workspace',
    feature: 'Monthly API & webhook runs',
    detail: 'Automated syncs to GitHub, GitLab, and CI pipelines',
    starter: '1,000 / mo',
    pro: '50,000 / mo',
    scale: '500,000 / mo',
  },
  {
    id: 'libraries',
    category: 'Collaboration',
    feature: 'Shared component libraries',
    detail: 'Publish versioned UI tokens across all team workspaces',
    starter: false,
    pro: true,
    scale: true,
  },
  {
    id: 'guest-reviewers',
    category: 'Collaboration',
    feature: 'External stakeholder reviewers',
    detail: 'Comment-only links for clients without paid seats',
    starter: '2 guests',
    pro: '25 guests',
    scale: 'Unlimited',
  },
  {
    id: 'branch-merge',
    category: 'Collaboration',
    feature: 'Parallel branches & review approvals',
    detail: 'Require designated sign-off before merging changes',
    starter: false,
    pro: true,
    scale: true,
  },
  {
    id: 'sso',
    category: 'Security',
    feature: 'SAML 2.0 SSO & SCIM provisioning',
    detail: 'Okta, Google Workspace, and Microsoft Entra ID sync',
    starter: false,
    pro: false,
    scale: true,
  },
  {
    id: 'audit-logs',
    category: 'Security',
    feature: 'Immutable audit logs',
    detail: 'Exportable JSON/CSV event stream for compliance checks',
    starter: false,
    pro: false,
    scale: true,
  },
  {
    id: 'residency',
    category: 'Security',
    feature: 'Regional data residency (EU / US)',
    detail: 'Pin workspace storage and backups to your chosen region',
    starter: false,
    pro: false,
    scale: true,
  },
  {
    id: 'support-channel',
    category: 'Support',
    feature: 'Support response channel',
    detail: 'Direct assistance from product engineers',
    starter: 'Community',
    pro: 'Email & Live Chat',
    scale: 'Dedicated Slack & SLA',
  },
  {
    id: 'uptime-sla',
    category: 'Support',
    feature: 'Contractual uptime SLA',
    detail: 'Guaranteed monthly availability with service credits',
    starter: false,
    pro: false,
    scale: '99.95%',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'trial',
    question: 'How does the 14-day free trial work?',
    answer:
      'You get full access to every feature in Pro or Scale for 14 days with no credit card required upfront. At the end of the trial, you can enter billing details to continue or switch to the free Starter plan without losing your workspaces.',
  },
  {
    id: 'seats',
    question: 'What happens when we add or remove team members mid-cycle?',
    answer:
      'Seats are prorated to the exact day. Adding a member mid-month only charges for the remaining days in that billing period, and removing a member automatically applies an unused-time credit toward your next invoice.',
  },
  {
    id: 'switch',
    question: 'Can we switch between monthly and annual billing later?',
    answer:
      'Yes. You can upgrade from monthly to annual at any time from workspace billing settings to immediately lock in the 20% annual discount. Any remaining balance from your current monthly cycle is credited automatically.',
  },
  {
    id: 'payment',
    question: 'Which payment methods and currencies are supported?',
    answer:
      'We accept all major credit and debit cards, Apple Pay, SEPA Direct Debit (EUR), and ACH bank transfers or annual invoicing for Scale plans with 10 or more seats. Invoices can be issued in USD, EUR, or GBP.',
  },
  {
    id: 'cancel',
    question: 'What happens to our data if we cancel a paid subscription?',
    answer:
      'Paid features remain active until the end of your current billing period. Afterward, your account downgrades to Starter rather than deleting your work, and you can export all project files and JSON schemas at any time.',
  },
];

export function convertAmount(usdAmount: number, currency: CurrencyCode): number {
  if (usdAmount === 0) return 0;
  const converted = usdAmount * CURRENCIES[currency].rate;
  return Math.round(converted);
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const { symbol } = CURRENCIES[currency];
  return `${symbol}${amount.toLocaleString('en-US')}`;
}
