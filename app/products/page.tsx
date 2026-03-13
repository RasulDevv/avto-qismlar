import Link from 'next/link';
import { ProductCard } from '@/components/shared/product-card';
import { Container } from '@/components/shared/container';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { getProducts } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function ProductsPage({ searchParams }: { searchParams: Record<string, string> }) {
  const data = await getProducts(searchParams);
  return (
    <Container>
      <div className="py-10">
        <h1 className="mb-6 text-4xl font-black">Mahsulotlar</h1>
        <form className="grid gap-4 rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800 md:grid-cols-6">
          <Input name="q" defaultValue={searchParams.q} placeholder="Qidirish" />
          <Select name="category" defaultValue={searchParams.category}><option value="">Kategoriya</option>{data.categories.map((c: any) => <option key={c} value={c}>{c}</option>)}</Select>
          <Select name="brand" defaultValue={searchParams.brand}><option value="">Brand</option>{data.brands.map((b: any) => <option key={b} value={b}>{b}</option>)}</Select>
          <Input type="number" name="min" defaultValue={searchParams.min} placeholder="Min narx" />
          <Input type="number" name="max" defaultValue={searchParams.max} placeholder="Max narx" />
          <Select name="sort" defaultValue={searchParams.sort}><option value="newest">Eng yangi</option><option value="cheap">Arzonidan</option><option value="expensive">Qimmatidan</option><option value="name">Nomi bo‘yicha</option></Select>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="inStock" value="true" defaultChecked={searchParams.inStock === 'true'} /> Omborda bor</label>
          <button className="rounded-xl bg-brand px-4 py-3 text-white">Filter</button>
        </form>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{data.products.map((p: any) => <ProductCard key={p._id} product={p} />)}</div>
        <div className="mt-8 flex gap-2">
          {Array.from({ length: data.pages }).map((_, i) => <Link className="rounded-lg border px-3 py-2" key={i} href={`/products?page=${i+1}`}>{i+1}</Link>)}
        </div>
      </div>
    </Container>
  );
}
