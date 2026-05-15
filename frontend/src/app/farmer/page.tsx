'use client';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DataTable from '@/components/data-table';
import { useRouter } from 'next/navigation';

const columns = [
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'middleName', label: 'Middle Name' },
  { key: 'contactNumber', label: 'Contact Number' },
  { key: 'status', label: 'Status' },
];

export default function FarmerPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const router = useRouter();

  const { data } = useQuery({
    queryKey: ['farmer', page, search],
    queryFn: () => api.getFarmers({ page, limit: 20, search }),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold">Farmers</h1>
          <p className="text-sm text-[var(--muted-foreground)]">Manage all farmers</p>
        </div>
        <button className="px-4 py-2 bg-[var(--primary)] text-white rounded-xl text-sm font-semibold hover:opacity-90">+ Add New</button>
      </div>
      <DataTable
        columns={columns}
        data={data?.data || []}
        total={data?.total || 0}
        page={page}
        totalPages={data?.totalPages || 1}
        onPageChange={setPage}
        onSearch={setSearch}
        onView={(item) => router.push('/farmer/' + item.id)}
      />
    </div>
  );
}