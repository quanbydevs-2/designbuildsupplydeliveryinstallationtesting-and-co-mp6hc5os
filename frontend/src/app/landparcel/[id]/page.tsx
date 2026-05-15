'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function LandParcelDetailPage() {
  const { id } = useParams();
  const { data } = useQuery({ queryKey: ['landparcel', id], queryFn: () => api.getLandParcel(id as string) });

  return (
    <div>
      <Link href="/landparcel" className="inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-4">
        <ArrowLeft size={14} /> Back to Land Parcels
      </Link>
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-6">
        <h2 className="text-lg font-bold mb-4">Land Parcel Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Farmer ID</p>
            <p className="text-sm">{data?.farmerID ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Parcel Name</p>
            <p className="text-sm">{data?.parcelName ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Area (hectares)</p>
            <p className="text-sm">{data?.area ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Soil Type</p>
            <p className="text-sm">{data?.soilType ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Water Source</p>
            <p className="text-sm">{data?.waterSource ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Tenure Type</p>
            <p className="text-sm">{data?.tenureType ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">GPS Coordinates</p>
            <p className="text-sm">{data?.gpsCoordinates ?? '-'}</p>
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