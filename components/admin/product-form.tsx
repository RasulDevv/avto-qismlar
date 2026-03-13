'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { productSchema } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function ProductForm({ initial }: { initial?: any }) {
  const router = useRouter();
  const { register, handleSubmit } = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: initial || { images: [] }
  });

  async function onSubmit(values: any) {
    const method = initial?._id ? 'PATCH' : 'POST';
    const url = initial?._id ? `/api/products/${initial._id}` : '/api/products';
    const images = values.imagesText ? values.imagesText.split(',').map((x: string) => x.trim()) : initial?.images || [];
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, images }) });
    const data = await res.json();
    if (!res.ok) return toast.error(data.message || 'Saqlash xatosi');
    toast.success('Saqlandi');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800 md:grid-cols-2">
      <Input placeholder="Name" {...register('name')} />
      <Input placeholder="Slug" {...register('slug')} />
      <Input placeholder="SKU" {...register('sku')} />
      <Input placeholder="Category" {...register('category')} />
      <Input placeholder="Brand" {...register('brand')} />
      <Input type="number" placeholder="Price" {...register('price')} />
      <Input type="number" placeholder="Stock" {...register('stock')} />
      <Input placeholder="Comma separated image URLs" {...register('imagesText' as any)} />
      <div className="md:col-span-2"><Textarea placeholder="Short description" {...register('shortDescription')} /></div>
      <div className="md:col-span-2"><Textarea placeholder="Description" {...register('description')} /></div>
      <Button>Saqlash</Button>
    </form>
  );
}
