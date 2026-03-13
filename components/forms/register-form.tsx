'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { registerSchema } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function RegisterForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema)
  });

  async function onSubmit(values: z.infer<typeof registerSchema>) {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values)
    });
    const data = await res.json();
    if (!res.ok) return toast.error(data.message || 'Ro‘yxatdan o‘tish xatosi');
    toast.success('Ro‘yxatdan o‘tildi');
    router.push('/login');
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-xl space-y-4 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
      <h1 className="text-2xl font-bold">Ro‘yxatdan o‘tish</h1>
      <Input placeholder="F.I.O" {...register('fullName')} />
      {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
      <Input placeholder="Email" {...register('email')} />
      <Input placeholder="Telefon" {...register('phone')} />
      <Input type="password" placeholder="Parol" {...register('password')} />
      <Button className="w-full" disabled={isSubmitting}>Ro‘yxatdan o‘tish</Button>
    </form>
  );
}
