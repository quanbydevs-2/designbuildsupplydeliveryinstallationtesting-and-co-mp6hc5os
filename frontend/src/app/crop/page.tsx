'use client';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import DataTable from '@/components/data-table';
import { useRouter } from 'next/navigation';

const columns = [
  { key: 'farmerID', label: 'Farmer ID' },
  { key: 'parcelID', label: 'Parcel ID' },
  { key: 'cropType', label: 'Crop Type' },
  { key: 'variety', label: 'Variety' },
  { key: 'status', label: 'Status' },
];

export default function CropPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const router = useRouter();

  const { data } = useQuery({
    queryKey: ['crop', page, search],
    queryFn: () => api.getCrops({ page, limit: 20, search }),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold">Crops</h1>
          <p className="text-sm text-[var(--muted-foreground)]">Manage all crops</p>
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
        onView={(item) => router.push('/crop/' + item.id)}
      />
    </div>
  );
}