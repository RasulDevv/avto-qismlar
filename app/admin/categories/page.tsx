import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/admin-shell';
import { getAuthSession } from '@/lib/session';
import { connectDB } from '@/lib/mongodb';
import Category from '@/models/Category';

export default async function AdminCategoriesPage() {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') redirect('/login');
  await connectDB();
  const categories = await Category.find().lean();
  return <AdminShell><h1 className="mb-6 text-3xl font-black">Category CRUD</h1><div className="rounded-2xl border p-6"><div className="space-y-3">{categories.map((c: any) => <div key={c._id} className="flex items-center justify-between rounded-xl border p-4"><div><p className="font-semibold">{c.name}</p><p className="text-sm text-zinc-500">{c.slug}</p></div></div>)}</div></div></AdminShell>;
}
