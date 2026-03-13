import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/shared/container';
import { ProductCard } from '@/components/shared/product-card';
import { formatPrice } from '@/lib/utils';
import { getProductBySlug } from '@/lib/data';
import { AddToCartInline } from './product-inline';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { product } = await getProductBySlug(params.slug);
  return { title: product ? `${(product as any).name} | AutoParts Pro` : 'Mahsulot topilmadi' };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { product, related } = await getProductBySlug(params.slug);
  if (!product) return notFound();
  const p: any = product;
  return (
    <Container>
      <div className="py-10">
        <div className="mb-6 text-sm text-zinc-500"><Link href="/">Bosh sahifa</Link> / <Link href="/products">Mahsulotlar</Link> / {p.name}</div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800">
              <Image src={p.images?.[0] || '/placeholder.png'} alt={p.name} fill className="object-cover" />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {p.images?.map((img: string, i: number) => <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-zinc-100"><Image src={img} alt={p.name} fill className="object-cover" /></div>)}
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-zinc-500">{p.category} • {p.brand}</p>
            <h1 className="text-4xl font-black">{p.name}</h1>
            <p className="text-3xl font-bold text-brand">{formatPrice(p.price)}</p>
            <p>{p.description}</p>
            <div className="grid gap-2 rounded-2xl border border-zinc-200 p-4 text-sm dark:border-zinc-800">
              <p>SKU: {p.sku}</p><p>Stock: {p.stock}</p><p>Category: {p.category}</p><p>Brand: {p.brand}</p>
            </div>
            <AddToCartInline product={JSON.parse(JSON.stringify(p))} />
          </div>
        </div>
        <section className="mt-16"><h2 className="mb-6 text-2xl font-bold">Related products</h2><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{related.map((x: any) => <ProductCard key={x._id} product={x} />)}</div></section>
      </div>
    </Container>
  );
}
