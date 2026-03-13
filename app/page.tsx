import Link from 'next/link';
import { Hero } from '@/components/shared/hero';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { ProductCard } from '@/components/shared/product-card';
import { getHomeData } from '@/lib/data';

export default async function HomePage() {
  const { categories, newest, featured, onSale, best } = await getHomeData();
  return (
    <main>
      <Hero />
      <Container>
        <section className="py-16">
          <SectionHeading title="Mashhur kategoriyalar" description="Dvigatel, tormoz, filtrlar va boshqa asosiy bo‘limlar." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.slice(0, 8).map((cat: any) => <Link key={cat._id} href={`/categories/${cat.slug}`} className="rounded-2xl border border-zinc-200 p-6 hover:border-brand dark:border-zinc-800"><h3 className="font-bold">{cat.name}</h3><p className="mt-2 text-sm text-zinc-500">{cat.description}</p></Link>)}
          </div>
        </section>
        <section className="py-8"><SectionHeading title="Yangi kelganlar" /> <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{newest.map((p: any) => <ProductCard key={p._id} product={p} />)}</div></section>
        <section className="py-8"><SectionHeading title="Eng ko‘p sotilganlar" /> <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{best.map((p: any) => <ProductCard key={p._id} product={p} />)}</div></section>
        <section className="py-8"><SectionHeading title="Aksiyadagi mahsulotlar" /> <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{onSale.map((p: any) => <ProductCard key={p._id} product={p} />)}</div></section>
        <section className="py-8"><SectionHeading title="Tavsiya etiladi" /> <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{featured.map((p: any) => <ProductCard key={p._id} product={p} />)}</div></section>
      </Container>
    </main>
  );
}
