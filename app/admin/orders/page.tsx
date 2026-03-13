import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/admin-shell';
import { getAuthSession } from '@/lib/session';
import { connectDB } from '@/lib/mongodb';
import Order from '@/models/Order';
import { formatPrice } from '@/lib/utils';

export default async function AdminOrdersPage() {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') redirect('/login');
  await connectDB();
  const orders = await Order.find().populate('user').sort({ createdAt: -1 }).lean();
  return <AdminShell><h1 className="mb-6 text-3xl font-black">Orders</h1><div className="overflow-x-auto rounded-2xl border"><table className="min-w-full text-sm"><thead><tr className="border-b"><th className="p-4 text-left">User</th><th className="p-4 text-left">Total</th><th className="p-4 text-left">Status</th></tr></thead><tbody>{orders.map((o: any) => <tr key={o._id} className="border-b"><td className="p-4">{o.user?.email || '—'}</td><td className="p-4">{formatPrice(o.totalPrice)}</td><td className="p-4">{o.status}</td></tr>)}</tbody></table></div></AdminShell>;
}
