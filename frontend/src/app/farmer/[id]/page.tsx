'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function FarmerDetailPage() {
  const { id } = useParams();
  const { data } = useQuery({ queryKey: ['farmer', id], queryFn: () => api.getFarmer(id as string) });

  return (
    <div>
      <Link href="/farmer" className="inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-4">
        <ArrowLeft size={14} /> Back to Farmers
      </Link>
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-6">
        <h2 className="text-lg font-bold mb-4">Farmer Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">First Name</p>
            <p className="text-sm">{data?.firstName ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Last Name</p>
            <p className="text-sm">{data?.lastName ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Middle Name</p>
            <p className="text-sm">{data?.middleName ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Contact Number</p>
            <p className="text-sm">{data?.contactNumber ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Complete Address</p>
            <p className="text-sm">{data?.address ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Barangay</p>
            <p className="text-sm">{data?.barangay ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Years of Experience</p>
            <p className="text-sm">{data?.farmingExperience ?? '-'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-1">Registration Date</p>
            <p className="text-sm">{data?.registrationDate ?? '-'}</p>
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