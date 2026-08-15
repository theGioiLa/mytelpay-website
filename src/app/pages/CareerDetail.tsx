import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router';
import {
  TrendingUp,
  LayoutGrid,
  Building2,
  GraduationCap,
  Clock,
  MapPin,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Flag,
  Loader2,
} from 'lucide-react';
import type { ElementType, ReactNode } from 'react';
import Chip from '@mui/material/Chip';
import { fetchCareerDetail } from '../apis/api';
import { StatusBadge, toJob, type Job } from './Careers';
import config from '../../config';


interface SidebarItemProps {
  icon: ElementType;
  label: string;
  value: ReactNode;
}

function SidebarItem({ icon: Icon, label, value }: SidebarItemProps) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-border/60 last:border-0">
      <div
        className="flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0"
        style={{ backgroundColor: 'var(--primary-soft)' }}
      >
        <Icon className="h-5 w-5" style={{ color: 'var(--primary)' }} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
        <p className="text-sm font-semibold text-foreground">{value}</p>
      </div>
    </div>
  );
}

export function CareerDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    const loadJob = async () => {
      setLoading(true);
      setError(false);
      try {
        const item = await fetchCareerDetail(id);
        if (!cancelled) {
          if (item) {
            setJob(toJob(item));
          } else {
            setError(true);
          }
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    loadJob();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin" style={{ color: 'var(--primary)' }} />
        <p className="text-muted-foreground">Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <p className="text-muted-foreground text-lg mb-6">Job not found.</p>
        <Link
          to="/careers"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-button)] font-semibold text-white"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Careers
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Breadcrumb */}
      <div className="border-b border-border/40 bg-card/60">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-[var(--primary)] transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/careers" className="hover:text-[var(--primary)] transition-colors">Careers</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium truncate max-w-[180px]">{job.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">

          {/* ── Main content ── */}
          <div className="flex-1 min-w-0">
            <div className="bg-card rounded-[var(--radius-xl)] border border-border p-7 md:p-10 shadow-[var(--shadow-sm)]">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-5">{job.title}</h1>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground pb-5 border-b border-border mb-7">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                  {job.experienceLevel}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                  {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                  Posted on {job.postedDate}
                </span>
                <StatusBadge status={job.status} />
              </div>

              {/* Job Description */}
              <section className="mb-8">
                <h2 className="text-lg font-bold mb-3" style={{ color: 'var(--primary)' }}>
                  Job Description
                </h2>
                <div
                  className="article-content text-sm text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: job.description }}
                />
              </section>

              {/* Requirements */}
              <section className="mb-10">
                <h2 className="text-lg font-bold mb-3" style={{ color: 'var(--primary)' }}>
                  Requirements
                </h2>
                <div
                  className="article-content text-sm text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: job.requirement }}
                />
                <p className='text-muted-foreground text-sm'>Send CV here: {config.careersEmail}</p>
              </section>

              {/* Bottom CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
                <a
                  href={`mailto:${config.careersEmail}`}
                  className="inline-flex items-center justify-center px-7 py-3 rounded-[var(--radius-button)] font-semibold text-white text-sm transition-all hover:scale-105 hover:shadow-[var(--shadow-md)]"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  APPLY HERE
                </a>
                <Link
                  to="/careers"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-[var(--radius-button)] font-semibold text-sm border transition-all hover:bg-[var(--primary-soft)] hover:border-[var(--primary)]"
                  style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}
                >
                  More Jobs
                </Link>
              </div>
        
            </div>
          </div>

          {/* ── Sidebar ── */}
          <aside className="w-full lg:w-72 xl:w-80 flex-shrink-0">
            {/* Apply CTA */}
            <a
              href={`mailto:${config.careersEmail}`}
              className="w-full flex items-center justify-center py-4 rounded-[var(--radius-card)] font-bold text-white tracking-wider text-sm transition-all hover:scale-105 hover:shadow-[var(--shadow-lg)] mb-5 block"
              style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
                boxShadow: '0 4px 20px rgba(217,48,121,0.35)',
              }}
            >
              APPLY HERE
            </a>

            {/* Info card */}
            <div className="bg-card rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-sm)] px-5 py-2">
              <SidebarItem icon={TrendingUp} label="Experience Level" value={job.experienceLevel} />
              <SidebarItem icon={LayoutGrid} label="Job Function" value={job.jobFunction} />
              <SidebarItem icon={Building2} label="Industry" value={job.industry} />
              <SidebarItem icon={GraduationCap} label="Min Education Level" value={job.minEducation} />
              <SidebarItem icon={Clock} label="Job Type" value={job.jobType} />
              <SidebarItem icon={MapPin} label="Job Location" value={job.location} />
              <SidebarItem icon={Calendar} label="Posted Date" value={job.postedDate} />
              <SidebarItem
                icon={CheckCircle2}
                label="Status"
                value={<StatusBadge status={job.status} />}
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
