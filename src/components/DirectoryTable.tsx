import { ExternalLink, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Directory } from '../types/directory';

type SortKey = 'domainRating' | 'monthlyVisits' | 'name';
type SortDir = 'asc' | 'desc';

interface DirectoryTableProps {
  directories: Directory[];
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
}

function DRBadge({ value }: { value: number }) {
  let colorClass = '';
  if (value >= 80) colorClass = 'bg-emerald-50 text-emerald-700 ring-emerald-200';
  else if (value >= 60) colorClass = 'bg-blue-50 text-blue-700 ring-blue-200';
  else if (value >= 40) colorClass = 'bg-amber-50 text-amber-700 ring-amber-200';
  else colorClass = 'bg-gray-50 text-gray-600 ring-gray-200';

  return (
    <span
      className={`inline-flex items-center justify-center w-10 h-7 rounded-md text-xs font-semibold ring-1 ${colorClass}`}
    >
      {value}
    </span>
  );
}

function PricingBadge({ pricing }: { pricing: string }) {
  const isFree = pricing.toLowerCase() === 'free';
  const isPaid =
    pricing.toLowerCase().includes('revenue') || pricing.toLowerCase() === 'paid';

  let cls = 'bg-gray-100 text-gray-600 ring-gray-200';
  if (isFree) cls = 'bg-teal-50 text-teal-700 ring-teal-200';
  else if (isPaid) cls = 'bg-orange-50 text-orange-700 ring-orange-200';
  else cls = 'bg-sky-50 text-sky-700 ring-sky-200';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ${cls}`}>
      {pricing}
    </span>
  );
}

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
  if (!active) return <ArrowUpDown size={13} className="text-gray-300" />;
  return dir === 'asc' ? (
    <ArrowUp size={13} className="text-gray-600" />
  ) : (
    <ArrowDown size={13} className="text-gray-600" />
  );
}

export default function DirectoryTable({
  directories,
  sortKey,
  sortDir,
  onSort,
}: DirectoryTableProps) {
  const headerClass =
    'px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider select-none';
  const sortableClass = `${headerClass} cursor-pointer hover:text-gray-800 transition-colors`;

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-100">
        <thead className="bg-gray-50">
          <tr>
            <th className={`${sortableClass} w-6`} onClick={() => onSort('name')}>
              <div className="flex items-center gap-1.5">
                Name
                <SortIcon active={sortKey === 'name'} dir={sortDir} />
              </div>
            </th>
            <th
              className={`${sortableClass} text-center`}
              onClick={() => onSort('domainRating')}
            >
              <div className="flex items-center justify-center gap-1.5">
                DR
                <SortIcon active={sortKey === 'domainRating'} dir={sortDir} />
              </div>
            </th>
            <th
              className={`${sortableClass}`}
              onClick={() => onSort('monthlyVisits')}
            >
              <div className="flex items-center gap-1.5">
                Monthly Visits
                <SortIcon active={sortKey === 'monthlyVisits'} dir={sortDir} />
              </div>
            </th>
            <th className={headerClass}>Submission</th>
            <th className={headerClass}>Pricing</th>
            <th className={`${headerClass} text-right`}>Link</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {directories.map((dir, idx) => (
            <tr
              key={dir.id}
              className={`group transition-colors hover:bg-blue-50/40 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
            >
              <td className="px-4 py-3.5 font-medium text-gray-900 text-sm whitespace-nowrap">
                {dir.name}
              </td>
              <td className="px-4 py-3.5 text-center">
                <DRBadge value={dir.domainRating} />
              </td>
              <td className="px-4 py-3.5 text-sm text-gray-600 whitespace-nowrap">
                {dir.monthlyVisits}
              </td>
              <td className="px-4 py-3.5 text-sm text-gray-500 max-w-[200px]">
                {dir.submissionExperience}
              </td>
              <td className="px-4 py-3.5">
                <PricingBadge pricing={dir.pricing} />
              </td>
              <td className="px-4 py-3.5 text-right">
                <a
                  href={dir.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors group-hover:underline underline-offset-2"
                >
                  Visit
                  <ExternalLink size={12} />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
