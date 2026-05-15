'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Database, CheckCircle, Clock, Users } from 'lucide-react';

export default function DashboardPage() {
  const { data: stats } = useQuery({ queryKey: ['stats'], queryFn: api.getStats });

  return (
    <div>
      <h1 className="text-xl font-bold mb-1">Dashboard</h1>
      <p className="text-sm text-[var(--muted-foreground)] mb-5">Welcome to Tubod Municipality Agriculture Information System</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-5">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-3"><Database size={18} /></div>
          <p className="text-2xl font-bold">{stats?.farmer ?? 0}</p>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">Farmers</p>
        </div>
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-5">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center mb-3"><CheckCircle size={18} /></div>
          <p className="text-2xl font-bold">{stats?.landparcel ?? 0}</p>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">Land Parcels</p>
        </div>
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/20 text-amber-600 flex items-center justify-center mb-3"><Clock size={18} /></div>
          <p className="text-2xl font-bold">{stats?.crop ?? 0}</p>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">Crops</p>
        </div>
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-5">
          <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-900/20 text-violet-600 flex items-center justify-center mb-3"><Users size={18} /></div>
          <p className="text-2xl font-bold">{stats?.livestock ?? 0}</p>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">Livestock</p>
        </div>
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-5">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-3"><Database size={18} /></div>
          <p className="text-2xl font-bold">{stats?.program ?? 0}</p>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">Programs</p>
        </div>
      </div>
    </div>
  );
}