import Link from 'next/link';
import { redirect } from 'next/navigation';
import { FaceEnrollmentCard } from './profile-face';
import { getAuthSession } from '@/lib/session';
import { getOrdersByUser } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

export default async function AccountPage() {
  const session = await getAuthSession();
  if (!session?.user) redirect('/login');
  const orders = await getOrdersByUser(session.user.id);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between"><div><h1 className="text-4xl font-black">Kabinet</h1><p className="text-zinc-500">{session.user.email}</p></div><Link href="/api/auth/signout" className="text-brand">Logout</Link></div>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border p-6"><h2 className="mb-4 text-2xl font-bold">Buyurtmalar tarixi</h2><div className="space-y-4">{orders.map((o: any) => <div key={o._id} className="rounded-xl border p-4"><div className="flex justify-between"><span className="font-semibold">#{String(o._id).slice(-6)}</span><span>{o.status}</span></div><p className="mt-2 text-sm text-zinc-500">{new Date(o.createdAt).toLocaleString('uz-UZ')}</p><p className="mt-2 font-bold">{formatPrice(o.totalPrice)}</p></div>)} {!orders.length && <p className="text-zinc-500">Buyurtmalar yo‘q</p>}</div></div>
        <FaceEnrollmentCard />
      </div>
    </div>
  );
}
