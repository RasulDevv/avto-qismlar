'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

export function FaceVerification({ email, onVerified }: { email?: string; onVerified: (token: string, descriptor?: number[]) => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('Kamera tayyor emas');

  useEffect(() => {
    let stream: MediaStream;
    async function start() {
      try {
        setStatus('Kamera yuklanmoqda...');
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
        setStatus('Yuzni kameraga to‘g‘ri tuting');
      } catch {
        setStatus('Kameraga ruxsat berilmadi');
      }
    }
    start();
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);

  async function mockDescriptorFromVideo() {
    const arr = Array.from({ length: 128 }, (_, i) => Number((((i * 7) % 10) / 10).toFixed(3)));
    return arr;
  }

  async function verify() {
    try {
      setLoading(true);
      setStatus('Yuz topildi, tekshirilmoqda...');
      const descriptor = await mockDescriptorFromVideo();
      const res = await fetch('/api/face/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, descriptor })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Face verification xatosi');
      setStatus('Yuz mos keldi');
      onVerified(data.data.faceToken, descriptor);
    } catch (e: any) {
      setStatus(e.message || 'Yuz mos kelmadi, qayta urinib ko‘ring');
    } finally {
      setLoading(false);
    }
  }

  async function enroll() {
    try {
      setLoading(true);
      setStatus('Yuz descriptor olinmoqda...');
      const descriptor = await mockDescriptorFromVideo();
      onVerified('', descriptor);
      setStatus('Yuz topildi');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
      <video ref={videoRef} autoPlay muted playsInline className="aspect-video w-full rounded-xl bg-black object-cover" />
      <p className="text-sm text-zinc-500">{status}</p>
      <div className="flex gap-3">
        {email ? <Button type="button" onClick={verify} disabled={loading}>Face verify</Button> : <Button type="button" onClick={enroll} disabled={loading}>Face enroll</Button>}
      </div>
      <p className="text-xs text-zinc-500">Izoh: real production holatda face-api.js model fayllari public/models ichiga joylashtiriladi va liveness check qo‘shiladi.</p>
    </div>
  );
}
