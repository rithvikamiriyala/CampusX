import { useMemo, useState } from 'react';
import { Bookmark, Briefcase, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import EmptyState from '../components/ui/EmptyState';

const OPP_CATEGORIES = [
  'All',
  'Internships',
  'Hackathons',
  'Coding Competitions',
  'Student Ambassador',
  'Workshops',
  'Certifications',
];

export default function Opportunities() {
  const { opportunities, savedOpportunityIds, toggleSaveOpportunity } = useData();
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [onlySaved, setOnlySaved] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return opportunities.filter((opp) => {
      if (onlySaved && !savedOpportunityIds.includes(opp.id)) return false;
      const matchCat = category === 'All' || opp.category === category;
      const matchQ =
        !q ||
        opp.title.toLowerCase().includes(q) ||
        opp.organization.toLowerCase().includes(q) ||
        opp.eligibility.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [opportunities, savedOpportunityIds, onlySaved, category, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Opportunity Hub</h1>
          <p className="text-sm text-[#858398]">
            Internships, hackathons, competitions, and certifications for students
          </p>
        </div>
        <button
          onClick={() => setOnlySaved((s) => !s)}
          className={onlySaved ? 'cx-btn-primary' : 'cx-btn-secondary'}
        >
          <Bookmark className="w-4 h-4" strokeWidth={1.5} />
          {onlySaved ? 'Showing Saved' : 'Saved Opportunities'}
        </button>
      </div>

      <div className="cx-card p-4 space-y-3">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-[#858398] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search opportunities or organizations..."
            className="cx-input pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {OPP_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                category === cat
                  ? 'bg-[#8064E9] text-white'
                  : 'bg-[#F8F7FC] dark:bg-[#13121D] text-[#858398]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No opportunities found"
          description="Adjust your filters or check back for newly verified listings."
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((opp) => {
            const saved = savedOpportunityIds.includes(opp.id);
            return (
              <article key={opp.id} className="cx-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] text-xs font-medium">
                        {opp.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ${
                          opp.verified
                            ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        <ShieldCheck className="w-3 h-3" strokeWidth={1.5} />
                        {opp.verified ? 'Verified' : 'Community Submission'}
                      </span>
                      {opp.isSample && (
                        <span className="text-[11px] text-[#858398]">Sample listing</span>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        toggleSaveOpportunity(opp.id);
                        addToast(saved ? 'Removed from saved' : 'Opportunity saved');
                      }}
                      className={`p-1.5 rounded-lg ${
                        saved ? 'text-[#8064E9] bg-[#F0ECFF] dark:bg-[#8064E9]/20' : 'text-[#858398]'
                      }`}
                      aria-label="Save opportunity"
                    >
                      <Bookmark className="w-4 h-4" strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <h2 className="text-base font-semibold mb-1">{opp.title}</h2>
                  <p className="text-xs font-medium text-[#858398] mb-3">{opp.organization}</p>
                  <p className="text-sm text-[#858398] mb-4">{opp.description}</p>
                </div>

                <div className="pt-4 border-t border-[#25233A]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#858398]">
                    <p>Eligibility: {opp.eligibility}</p>
                    <p className="font-medium text-[#25233A] dark:text-[#F4F3FA] mt-0.5">
                      Deadline: {opp.deadline}
                    </p>
                  </div>
                  <a
                    href={opp.applyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cx-btn-primary py-2 px-3.5 text-xs"
                  >
                    Apply
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
