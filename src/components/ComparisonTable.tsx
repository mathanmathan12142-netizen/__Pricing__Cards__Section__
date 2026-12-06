import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import {
  COMPARISON_ROWS,
  ComparisonValue,
  FeatureCategory,
  PlanId,
} from '../data/pricing';

interface ComparisonTableProps {
  onSelectPlan: (planId: Exclude<PlanId, 'enterprise'>) => void;
}

const CATEGORIES: FeatureCategory[] = [
  'All',
  'Workspace',
  'Collaboration',
  'Security',
  'Support',
];

function renderCell(value: ComparisonValue, highlighted = false) {
  if (typeof value === 'boolean') {
    if (value) {
      return (
        <span className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-900">
          <Check
            className={`h-4 w-4 ${highlighted ? 'text-blue-600' : 'text-slate-700'}`}
            aria-hidden="true"
          />
          <span className="sr-only">Included</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center text-slate-400">
        <Minus className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }

  return (
    <span className="font-mono-tabular text-sm font-medium text-slate-800">
      {value}
    </span>
  );
}

export function ComparisonTable({ onSelectPlan }: ComparisonTableProps) {
  const [category, setCategory] = useState<FeatureCategory>('All');
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  const visibleRows = COMPARISON_ROWS.filter((row) => {
    const matchesCategory = category === 'All' || row.category === category;
    if (!matchesCategory) return false;
    if (!onlyDifferences) return true;
    return !(row.starter === row.pro && row.pro === row.scale);
  });

  return (
    <section id="compare" className="mx-auto mt-24 max-w-6xl px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Compare plan specifications
          </h2>
          <p className="mt-2 max-w-xl text-base text-slate-600">
            Inspect storage quotas, collaboration limits, and security controls side by side.
          </p>
        </div>

        <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyDifferences}
            onChange={(e) => setOnlyDifferences(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
          />
          <span>Show differences only</span>
        </label>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter features by category"
        className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1 w-fit max-w-full"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            role="tab"
            type="button"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
            className={`rounded-md px-3.5 py-2 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              category === cat
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Responsive Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70">
              <th scope="col" className="w-2/5 px-6 py-4 text-xs font-semibold text-slate-500">
                Capability
              </th>
              <th scope="col" className="w-1/5 px-6 py-4 text-center text-sm font-semibold text-slate-900">
                <div className="flex flex-col items-center gap-2">
                  <span>Starter</span>
                  <button
                    type="button"
                    onClick={() => onSelectPlan('starter')}
                    className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Select Starter
                  </button>
                </div>
              </th>
              <th scope="col" className="w-1/5 bg-slate-900/[0.03] px-6 py-4 text-center text-sm font-semibold text-slate-900">
                <div className="flex flex-col items-center gap-2">
                  <span>Pro</span>
                  <button
                    type="button"
                    onClick={() => onSelectPlan('pro')}
                    className="rounded-md bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Start Pro Trial
                  </button>
                </div>
              </th>
              <th scope="col" className="w-1/5 px-6 py-4 text-center text-sm font-semibold text-slate-900">
                <div className="flex flex-col items-center gap-2">
                  <span>Scale</span>
                  <button
                    type="button"
                    onClick={() => onSelectPlan('scale')}
                    className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Start Scale Trial
                  </button>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {visibleRows.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-sm text-slate-500">
                  All features in this category are identical across plans. Uncheck &ldquo;Show differences only&rdquo; to view them.
                </td>
              </tr>
            ) : (
              visibleRows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-medium text-slate-900">
                        {row.feature}
                      </span>
                      <span className="text-xs text-slate-400">
                        · {row.category}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{row.detail}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {renderCell(row.starter)}
                  </td>
                  <td className="bg-slate-900/[0.03] px-6 py-4 text-center">
                    {renderCell(row.pro, true)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {renderCell(row.scale)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
