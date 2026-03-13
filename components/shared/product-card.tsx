'use client';

import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';

export function ProductCard({ product }: { product: any }) {
  const addItem = useCartStore((s) => s.addItem);
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-soft transition hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900">
      <Link href={`/products/${product.slug}`}>
        <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
          <Image src={product.images?.[0] || '/placeholder.png'} alt={product.name} fill className="object-cover" />
        </div>
      </Link>
      <div className="space-y-2">
        <p className="text-xs text-zinc-500">{product.category} • {product.brand}</p>
        <Link href={`/products/${product.slug}`} className="line-clamp-2 text-lg font-semibold">{product.name}</Link>
        <p className="text-sm text-zinc-500">SKU: {product.sku}</p>
        <p className="line-clamp-2 text-sm text-zinc-500">{product.shortDescription}</p>
        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="font-bold text-brand">{formatPrice(product.price)}</p>
            <p className="text-xs text-zinc-500">Stock: {product.stock}</p>
          </div>
          <Button onClick={() => { addItem({ productId: product._id, name: product.name, slug: product.slug, image: product.images?.[0] || '', price: product.price, quantity: 1, stock: product.stock, sku: product.sku }); toast.success('Savatga qo‘shildi'); }}>Savatga</Button>
        </div>
      </div>
    </div>
  );
}
