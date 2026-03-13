'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { loginSchema } from '@/lib/validators';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FaceVerification } from '@/components/shared/face-verification';

export function LoginForm() {
  const router = useRouter();
  const [faceToken, setFaceToken] = useState('');
  const [showFace, setShowFace] = useState(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema)
  });

  const emailValue = watch('email');

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    const res = await signIn('credentials', {
      email: values.email,
      password: values.password,
      faceToken,
      redirect: false
    });

    if (res?.error) {
      toast.error(res.error);
      if (res.error.includes('face')) setShowFace(true);
      return;
    }
    toast.success('Muvaffaqiyatli login qilindi');
    router.push('/account');
    router.refresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
        <h1 className="text-2xl font-bold">Kirish</h1>
        <Input placeholder="Email" {...register('email')} />
        {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        <Input type="password" placeholder="Parol" {...register('password')} />
        {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
        <Button disabled={isSubmitting} className="w-full">Kirish</Button>
        <button type="button" className="text-sm text-brand" onClick={() => setShowFace((s) => !s)}>Admin face verification</button>
      </form>
      {showFace && <FaceVerification email={emailValue} onVerified={(token) => { setFaceToken(token); toast.success('Yuz mos keldi, endi login qiling'); }} />}
    </div>
  );
}
