'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ProgramDetailPage() {
  const { id } = useParams();
  const { data } = useQuery({ queryKey: ['program', id], queryFn: () => api.getProgram(id as string) });

  return (
    <div>
      <Link href="/program" className="inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-4">
        <ArrowLeft size={14} /> Back to Programs
      </Link>
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-6">
        <h2 className="text-lg font-bold mb-4">Program Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Program Name</p>
            <p className="text-sm">{data?.programName ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Description</p>
            <p className="text-sm">{data?.description ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Start Date</p>
            <p className="text-sm">{data?.startDate ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">End Date</p>
            <p className="text-sm">{data?.endDate ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Budget Amount</p>
            <p className="text-sm">{data?.budget ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Target Beneficiaries</p>
            <p className="text-sm">{data?.targetBeneficiaries ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Status</p>
            <p className="text-sm">{data?.status ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Status</p>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${data?.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{data?.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}