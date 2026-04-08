import { useState, useMemo } from 'react';
import Header from './components/Header';
import DirectoryTable from './components/DirectoryTable';
import Pagination from './components/Pagination';
import { directories } from './data/directories';
import { Directory } from './types/directory';

type SortKey = 'domainRating' | 'monthlyVisits' | 'name';
type SortDir = 'asc' | 'desc';

const ITEMS_PER_PAGE = 10;

function parseVisits(visits: string): number {
  const clean = visits.replace(/,/g, '').toUpperCase();
  if (clean.endsWith('M')) return parseFloat(clean) * 1_000_000;
  if (clean.endsWith('K')) return parseFloat(clean) * 1_000;
  return parseFloat(clean) || 0;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('domainRating');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
    setCurrentPage(1);
  };

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return directories;
    return directories.filter(
      (d: Directory) =>
        d.name.toLowerCase().includes(q) ||
        d.submissionExperience.toLowerCase().includes(q) ||
        d.pricing.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'name') {
        cmp = a.name.localeCompare(b.name);
      } else if (sortKey === 'domainRating') {
        cmp = a.domainRating - b.domainRating;
      } else if (sortKey === 'monthlyVisits') {
        cmp = parseVisits(a.monthlyVisits) - parseVisits(b.monthlyVisits);
      }
      return sortDir === 'desc' ? -cmp : cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return sorted.slice(start, start + ITEMS_PER_PAGE);
  }, [sorted, safePage]);

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        totalCount={directories.length}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            Submit Your Product
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Sorted by domain rating by default. Click column headers to re-sort.
          </p>
        </div>

        <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm bg-emerald-100 ring-1 ring-emerald-200" />
            DR 80+ — High authority
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm bg-blue-100 ring-1 ring-blue-200" />
            DR 60–79 — Good authority
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm bg-amber-100 ring-1 ring-amber-200" />
            DR 40–59 — Moderate
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm bg-gray-100 ring-1 ring-gray-200" />
            DR &lt;40 — Building
          </span>
        </div>

        {paginated.length > 0 ? (
          <>
            <DirectoryTable
              directories={paginated}
              sortKey={sortKey}
              sortDir={sortDir}
              onSort={handleSort}
            />
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={sorted.length}
              itemsPerPage={ITEMS_PER_PAGE}
              onPrev={() => setCurrentPage((p) => Math.max(1, p - 1))}
              onNext={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              onPageSelect={(p) => setCurrentPage(p)}
            />
          </>
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white py-16 text-center">
            <p className="text-gray-500 text-sm">No directories match your search.</p>
            <button
              onClick={() => handleSearchChange('')}
              className="mt-3 text-sm text-blue-600 hover:underline"
            >
              Clear search
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-100 bg-white mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            {directories.length} directories · Data sourced from publicly available metrics
          </p>
          <p className="text-xs text-gray-400">Updated 2024</p>
        </div>
      </footer>
    </div>
  );
}
