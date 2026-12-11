'use client';

import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import { AchievementForm } from '@/components/admin/AchievementForm';

function EditContent() {
  const { id } = useParams();
  return <AchievementForm achievementId={id} />;
}

// useParams() hanya tersedia saat runtime, jadi dibungkus Suspense agar halaman bisa di-prerender.
export default function EditPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <EditContent />
    </Suspense>
  );
}
