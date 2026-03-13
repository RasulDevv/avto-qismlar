import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/admin-shell';
import { getAuthSession } from '@/lib/session';
import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';
import Order from '@/models/Order';
import User from '@/models/User';

export default async function AdminPage() {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') redirect('/login');
  await connectDB();
  const [products, orders, users] = await Promise.all([Product.countDocuments(), Order.countDocuments(), User.countDocuments()]);
  return <AdminShell><div className="grid gap-6 md:grid-cols-3">{[['Products', products], ['Orders', orders], ['Users', users]].map(([label, value]) => <div key={label} className="rounded-2xl border p-6"><p className="text-sm text-zinc-500">{label}</p><p className="mt-3 text-4xl font-black">{value}</p></div>)}</div></AdminShell>;
}
