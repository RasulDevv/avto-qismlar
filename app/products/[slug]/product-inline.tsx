'use client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cart-store';

export function AddToCartInline({ product }: { product: any }) {
  const addItem = useCartStore((s) => s.addItem);
  return <Button onClick={() => { addItem({ productId: product._id, name: product.name, slug: product.slug, image: product.images?.[0] || '', price: product.price, quantity: 1, stock: product.stock, sku: product.sku }); toast.success('Savatga qo‘shildi'); }}>Savatga qo‘shish</Button>;
}
