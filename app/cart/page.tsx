'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';

export default function CartPage() {
  const { items, removeItem, updateQty, total } = useCartStore();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-8 text-4xl font-black">Savat</h1>
      {!items.length ? <div className="rounded-2xl border p-10 text-center">Savat bo‘sh</div> : (
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-4">
            {items.map((item) => <div key={item.productId} className="flex items-center justify-between rounded-2xl border p-4"><div><p className="font-bold">{item.name}</p><p className="text-sm text-zinc-500">{item.sku}</p><p>{formatPrice(item.price)}</p></div><div className="flex items-center gap-3"><input type="number" min={1} max={item.stock} value={item.quantity} onChange={(e) => updateQty(item.productId, Number(e.target.value))} className="w-20 rounded-lg border px-3 py-2" /><button onClick={() => removeItem(item.productId)} className="text-red-500">O‘chirish</button></div></div>)}
          </div>
          <div className="rounded-2xl border p-6"><p className="text-xl font-bold">Jami: {formatPrice(total())}</p><Link href="/checkout"><Button className="mt-4 w-full">Checkout</Button></Link></div>
        </div>
      )}
    </div>
  );
}
