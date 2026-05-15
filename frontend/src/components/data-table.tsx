'use client';
import { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Eye, Pencil, Trash2 } from 'lucide-react';

interface Column { key: string; label: string; }

export default function DataTable({ columns, data, total, page, totalPages, onPageChange, onSearch, onView, onEdit, onDelete }: {
  columns: Column[]; data: any[]; total: number; page: number; totalPages: number;
  onPageChange: (p: number) => void; onSearch: (q: string) => void;
  onView?: (item: any) => void; onEdit?: (item: any) => void; onDelete?: (item: any) => void;
}) {
  const [search, setSearch] = useState('');

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] overflow-hidden">
      <div className="p-4 border-b border-[var(--border)] flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input value={search} onChange={e => { setSearch(e.target.value); onSearch(e.target.value); }}
            placeholder="Search..." className="w-full pl-9 pr-3 py-1.5 text-sm border border-[var(--border)] rounded-xl bg-[var(--background)] outline-none focus:border-[var(--primary)]" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead><tr className="bg-[var(--muted)]">
            {columns.map(c => <th key={c.key} className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">{c.label}</th>)}
            <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)] w-[100px]">Actions</th>
          </tr></thead>
          <tbody>
            {data.length === 0 ? (
              <tr><td colSpan={columns.length + 1} className="text-center py-10 text-[var(--muted-foreground)] text-sm">No records found</td></tr>
            ) : data.map((row, i) => (
              <tr key={i} className="border-b border-[var(--border)] hover:bg-[var(--muted)] transition">
                {columns.map(c => <td key={c.key} className="px-4 py-2.5 text-sm">{
                  c.key === 'status' ? <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${row[c.key] === 'Active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>{row[c.key]}</span>
                  : String(row[c.key] ?? '-')
                }</td>)}
                <td className="px-4 py-2.5">
                  <div className="flex gap-1">
                    {onView && <button onClick={() => onView(row)} className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:opacity-70 dark:bg-blue-900/20"><Eye size={12} /></button>}
                    {onEdit && <button onClick={() => onEdit(row)} className="p-1.5 rounded-lg bg-amber-50 text-amber-600 hover:opacity-70 dark:bg-amber-900/20"><Pencil size={12} /></button>}
                    {onDelete && <button onClick={() => onDelete(row)} className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:opacity-70 dark:bg-red-900/20"><Trash2 size={12} /></button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-3 border-t border-[var(--border)] flex items-center justify-between text-sm text-[var(--muted-foreground)]">
        <span>Showing {(page - 1) * 20 + 1}-{Math.min(page * 20, total)} of {total}</span>
        <div className="flex gap-1">
          <button onClick={() => onPageChange(page - 1)} disabled={page <= 1} className="p-1.5 rounded-lg border border-[var(--border)] disabled:opacity-30"><ChevronLeft size={14} /></button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => onPageChange(p)} className={`px-3 py-1 rounded-lg text-xs font-medium ${p === page ? 'bg-[var(--primary)] text-white' : 'border border-[var(--border)] hover:bg-[var(--muted)]'}`}>{p}</button>
          ))}
          <button onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} className="p-1.5 rounded-lg border border-[var(--border)] disabled:opacity-30"><ChevronRight size={14} /></button>
        </div>
      </div>
    </div>
  );
}