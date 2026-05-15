'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function LivestockDetailPage() {
  const { id } = useParams();
  const { data } = useQuery({ queryKey: ['livestock', id], queryFn: () => api.getLivestock(id as string) });

  return (
    <div>
      <Link href="/livestock" className="inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-4">
        <ArrowLeft size={14} /> Back to Livestock
      </Link>
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-6">
        <h2 className="text-lg font-bold mb-4">Livestock Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Farmer ID</p>
            <p className="text-sm">{data?.farmerID ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Species</p>
            <p className="text-sm">{data?.species ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Breed</p>
            <p className="text-sm">{data?.breed ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Number of Animals</p>
            <p className="text-sm">{data?.quantity ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Acquisition Date</p>
            <p className="text-sm">{data?.acquisitionDate ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Health Status</p>
            <p className="text-sm">{data?.healthStatus ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Vaccination Complete</p>
            <p className="text-sm">{data?.vaccinationStatus ?? '-'}</p>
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