import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Search, MapPin, LayoutGrid, ChevronDown, Briefcase, Loader2 } from 'lucide-react';
import Pagination from '@mui/material/Pagination';
import Chip from '@mui/material/Chip';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '../components/ui/dropdown-menu';
import { fetchCareers, fetchSectors } from '../apis/api';
import { formatDate } from '../utils/shared';
import type { CareerItem } from '../../types';

const PAGE_SIZE = 20;
const LOCATIONS = ['All Locations', 'Yangon', 'Mandalay'];

export interface Job {
  id: string;
  title: string;
  experienceLevel: string;
  posts: number;
  location: string;
  postedDate: string;
  status: 'Open' | 'Closed';
  jobFunction: string;
  industry: string;
  minEducation: string;
  jobType: string;
  description: string;
  requirement: string;
}

export function toJob(item: CareerItem): Job {
  return {
    id: item.id,
    title: item.position,
    experienceLevel: item.experienceLevel,
    posts: item.numOfPost,
    location: item.location,
    postedDate: formatDate(item.createdAt),
    status: item.status?.toLowerCase() === 'open' ? 'Open' : 'Closed',
    jobFunction: item.sector,
    industry: item.industry,
    minEducation: item.education,
    jobType: item.jobType,
    description: item.description,
    requirement: item.requirement,
  };
}

export function Careers() {
  const { t } = useTranslation();
  const [keyword, setKeyword] = useState('');
  const [jobFunction, setJobFunction] = useState('All Sectors');
  const [location, setLocation] = useState('All Locations');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [sectors, setSectors] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const resultsRef = useRef<HTMLDivElement>(null);

  const runSearch = useCallback(async (targetPage: number) => {
    setLoading(true);
    setError(false);
    try {
      const result = await fetchCareers({
        search: keyword || undefined,
        sector: jobFunction === 'All Sectors' ? undefined : jobFunction,
        location: location === 'All Locations' ? undefined : location,
        page: targetPage,
        size: PAGE_SIZE,
      });
      setJobs(result.content.map(toJob));
      setTotalPages(result.totalPages);
      setTotalElements(result.totalElements);
      setPage(result.page);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [keyword, jobFunction, location]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(false);
      try {
        const [careers, sectorList] = await Promise.all([
          fetchCareers({ page: 0, size: PAGE_SIZE }),
          fetchSectors(),
        ]);
        setJobs(careers.content.map(toJob));
        setTotalPages(careers.totalPages);
        setTotalElements(careers.totalElements);
        setPage(careers.page);
        if (sectorList.length > 0) setSectors(sectorList);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const goToPage = (targetPage: number) => {
    if (targetPage < 0 || targetPage >= totalPages || loading) return;
    runSearch(targetPage);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFind = () => {
    runSearch(0);
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section
        className="relative overflow-hidden py-16 md:py-24"
        style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <Briefcase className="absolute -top-6 -right-6 h-64 w-64 text-white" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6 mx-auto">
            <Briefcase className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('careers.banner.title')}</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            {t('careers.banner.subtitle')}
          </p>
        </div>
      </section>

      {/* Search bar */}
      <section className="py-8 bg-[var(--primary-soft)]/30">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-md)] p-5 flex flex-col md:flex-row gap-3">
            {/* Keyword */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="All Positions, Job Description, Keywords"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm rounded-[var(--radius-input)] border border-border bg-background focus:outline-none focus:border-[var(--primary)] transition-colors"
              />
            </div>

            {/* Job Function dropdown */}
            <div className="min-w-[180px]">
              <DropdownMenu>
                <DropdownMenuTrigger className="w-full flex items-center gap-2 px-4 py-2.5 text-sm rounded-[var(--radius-input)] border border-primary bg-background text-left transition-colors cursor-pointer">
                  <LayoutGrid className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span className="flex-1 truncate text-gray-700">{jobFunction}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[180px]">
                  {['All Sectors', ...sectors].map((fn) => (
                    <DropdownMenuItem
                      key={fn}
                      onClick={() => setJobFunction(fn)}
                      className={`text-gray-700 hover:outline-none focus:bg-[var(--primary-soft)] focus:text-[var(--primary)] ${jobFunction === fn ? 'bg-[var(--primary-soft)] text-[var(--primary)]' : ''}`}
                    >
                      {fn}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Location dropdown */}
            <div className="min-w-[160px]">
              <DropdownMenu>
                <DropdownMenuTrigger className="w-full flex items-center gap-2 px-4 py-2.5 text-sm rounded-[var(--radius-input)] border border-primary bg-background text-left transition-colors cursor-pointer">
                  <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span className="flex-1 truncate text-gray-700">{location}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[160px]">
                  {LOCATIONS.map((loc) => (
                    <DropdownMenuItem
                      key={loc}
                      onClick={() => setLocation(loc)}
                      className={`text-gray-700 focus:bg-[var(--primary-soft)] focus:text-[var(--primary)] hover:outline-none ${location === loc ? 'bg-[var(--primary-soft)] text-[var(--primary)]' : ''}`}
                    >
                      {loc}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <button
              onClick={handleFind}
              className="px-8 py-2.5 rounded-[var(--radius-button)] font-semibold text-white text-sm transition-all hover:scale-105 hover:shadow-[var(--shadow-md)] flex-shrink-0"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              Find Jobs
            </button>
          </div>
        </div>
      </section>

      {/* Job table */}
      <section ref={resultsRef} className="py-10 md:py-16 scroll-mt-24">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-10 w-10 animate-spin" style={{ color: 'var(--primary)' }} />
            </div>
          ) : error ? (
            <div className="text-center py-24">
              <p className="text-muted-foreground mb-6">Failed to load jobs. Please try again.</p>
              <button
                onClick={() => runSearch(page)}
                className="px-6 py-2.5 rounded-[var(--radius-button)] font-semibold text-white text-sm transition-all hover:scale-105"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--primary)' }}>
                {totalElements} Job{totalElements !== 1 ? 's' : ''} Found
              </h2>

              {/* Desktop table */}
              <div className="hidden md:block bg-card rounded-[var(--radius-xl)] border border-border overflow-hidden shadow-[var(--shadow-sm)]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      {['Position', 'Experience Level', 'Posts', 'Job Location', 'Posted Date', 'Status', ''].map((h) => (
                        <th
                          key={h}
                          className="px-5 py-4 text-left font-semibold text-xs uppercase tracking-wide"
                          style={{ color: 'var(--primary)' }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-muted-foreground">
                          No jobs match your search criteria.
                        </td>
                      </tr>
                    ) : (
                      jobs.map((job, i) => (
                        <tr
                          key={job.id}
                          className={`border-b border-border/50 transition-colors hover:bg-[var(--primary-soft)]/20 ${i % 2 === 1 ? 'bg-muted/10' : ''}`}
                        >
                          <td className="px-5 py-4 font-semibold text-foreground">{job.title}</td>
                          <td className="px-5 py-4 text-muted-foreground">{job.experienceLevel}</td>
                          <td className="px-5 py-4 text-muted-foreground">{job.posts}</td>
                          <td className="px-5 py-4 text-muted-foreground">{job.location}</td>
                          <td className="px-5 py-4 text-muted-foreground whitespace-nowrap">{job.postedDate}</td>
                          <td className="px-5 py-4">
                            <StatusBadge status={job.status} />
                          </td>
                          <td className="px-5 py-4">
                            <Link
                              to={`/careers/${job.id}`}
                              className="bg-primary px-4 py-2 rounded-[var(--radius-button)] text-xs font-semibold text-white transition-all hover:scale-105 hover:shadow-[var(--shadow-sm)] inline-block whitespace-nowrap"
                            >
                              View Job
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="md:hidden space-y-4">
                {jobs.length === 0 ? (
                  <p className="text-center text-muted-foreground py-12">No jobs match your search criteria.</p>
                ) : (
                  jobs.map((job) => (
                    <div key={job.id} className="bg-card rounded-[var(--radius-card)] border border-border p-5 shadow-[var(--shadow-sm)]">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="font-bold text-base text-foreground">{job.title}</h3>
                        <StatusBadge status={job.status} />
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">{job.experienceLevel}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" style={{ color: 'var(--primary)' }} />
                          {job.location}
                        </span>
                        <span>{job.postedDate}</span>
                      </div>
                      <Link
                        to={`/careers/${job.id}`}
                        className="w-full flex items-center justify-center py-2.5 rounded-[var(--radius-button)] text-sm font-semibold text-white transition-all hover:scale-105"
                        style={{ backgroundColor: 'var(--primary)' }}
                      >
                        View Job
                      </Link>
                    </div>
                  ))
                )}
              </div>

              {/* Pagination */}
              {totalPages > 0 && totalElements > 0 && (
                <div className="mt-8 flex items-center justify-center">
                  <Pagination
                    count={totalPages}
                    page={page + 1}
                    onChange={(_, value) => goToPage(value - 1)}
                    color="primary"
                    shape="rounded"
                    showFirstButton
                    showLastButton
                    disabled={loading}
                    className="[&_.MuiPaginationItem-root]:text-gray-700 [&_.MuiPaginationItem-root.Mui-selected]:!bg-[var(--primary)] [&_.MuiPaginationItem-root.Mui-selected]:!text-white"
                  />
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export function StatusBadge({ status }: { status: 'Open' | 'Closed' }) {
  const open = status === 'Open';
  return (
    <Chip
      label={status}
      size="small"
      className={open
        ? 'font-semibold text-xs !text-emerald-600 !bg-[rgba(5,150,105,0.1)]'
        : 'font-semibold text-xs !text-red-600 !bg-[rgba(220,38,38,0.1)]'}
    />
  );
}
