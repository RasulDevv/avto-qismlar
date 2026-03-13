'use client';

import { toast } from 'sonner';
import { FaceVerification } from '@/components/shared/face-verification';

export function FaceEnrollmentCard() {
  async function saveFace(descriptor?: number[]) {
    const res = await fetch('/api/face/enroll', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ descriptor }) });
    const data = await res.json();
    if (!res.ok) return toast.error(data.message || 'Face enroll xatosi');
    toast.success('Face enrollment saqlandi');
  }
  return (
    <div className="rounded-2xl border p-6">
      <h2 className="mb-4 text-2xl font-bold">Face enrollment</h2>
      <FaceVerification onVerified={(_, descriptor) => saveFace(descriptor)} />
    </div>
  );
}
