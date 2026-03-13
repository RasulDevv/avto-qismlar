'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { orderSchema } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';

export function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.total)();
  const clear = useCartStore((s) => s.clear);
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<z.infer<typeof orderSchema>>({
    resolver: zodResolver(orderSchema),
    defaultValues: { items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) } as any
  });

  async function onSubmit(values: any) {
    const payload = { ...values, items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) };
    const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (!res.ok) return toast.error(data.message || 'Buyurtma xatosi');
    toast.success('Buyurtma qabul qilindi');
    clear();
    router.push('/account');
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
        <Input placeholder="To‘liq ism" {...register('fullName')} />
        <Input placeholder="Telefon" {...register('phone')} />
        <Textarea placeholder="Manzil" {...register('address')} />
        <Textarea placeholder="Izoh" {...register('note')} />
        <Button disabled={isSubmitting}>Buyurtma berish</Button>
      </form>
      <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
        <h2 className="mb-4 text-xl font-bold">Buyurtma xulosasi</h2>
        <div className="space-y-3">
          {items.map((item) => <div key={item.productId} className="flex justify-between text-sm"><span>{item.name} x {item.quantity}</span><span>{formatPrice(item.price * item.quantity)}</span></div>)}
        </div>
        <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <div className="flex justify-between font-bold"><span>Jami</span><span>{formatPrice(total)}</span></div>
        </div>
      </div>
    </div>
  );
}
