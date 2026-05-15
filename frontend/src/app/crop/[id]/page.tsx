'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CropDetailPage() {
  const { id } = useParams();
  const { data } = useQuery({ queryKey: ['crop', id], queryFn: () => api.getCrop(id as string) });

  return (
    <div>
      <Link href="/crop" className="inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-4">
        <ArrowLeft size={14} /> Back to Crops
      </Link>
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-6">
        <h2 className="text-lg font-bold mb-4">Crop Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Farmer ID</p>
            <p className="text-sm">{data?.farmerID ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Parcel ID</p>
            <p className="text-sm">{data?.parcelID ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Crop Type</p>
            <p className="text-sm">{data?.cropType ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Variety</p>
            <p className="text-sm">{data?.variety ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Planting Date</p>
            <p className="text-sm">{data?.plantingDate ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Expected Harvest</p>
            <p className="text-sm">{data?.expectedHarvestDate ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Planted Area (ha)</p>
            <p className="text-sm">{data?.plantedArea ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Expected Yield (tons)</p>
            <p className="text-sm">{data?.expectedYield ?? '-'}</p>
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