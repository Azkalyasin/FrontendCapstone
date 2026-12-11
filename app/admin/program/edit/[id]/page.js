'use client';

import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import { ProgramForm } from '@/components/admin/ProgramForm';

function EditContent() {
  const { id } = useParams();
  return <ProgramForm programId={id} />;
}

// useParams() hanya tersedia saat runtime, jadi dibungkus Suspense agar halaman bisa di-prerender.
export default function EditPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <EditContent />
    </Suspense>
  );
}
