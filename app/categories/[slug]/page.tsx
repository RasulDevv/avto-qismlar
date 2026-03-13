import { notFound } from 'next/navigation';
import { Container } from '@/components/shared/container';
import { ProductCard } from '@/components/shared/product-card';
import { connectDB } from '@/lib/mongodb';
import Category from '@/models/Category';
import Product from '@/models/Product';

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  await connectDB();
  const category = await Category.findOne({ slug: params.slug }).lean();
  if (!category) return notFound();
  const products = await Product.find({ category: (category as any).name }).lean();
  return <Container><div className="py-10"><h1 className="mb-2 text-4xl font-black">{(category as any).name}</h1><p className="mb-8 text-zinc-500">{(category as any).description}</p><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{products.map((p: any) => <ProductCard key={p._id} product={p} />)}</div></div></Container>;
}
