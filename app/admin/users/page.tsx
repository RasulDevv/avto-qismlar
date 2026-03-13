import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/admin-shell';
import { getAuthSession } from '@/lib/session';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export default async function AdminUsersPage() {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') redirect('/login');
  await connectDB();
  const users = await User.find().lean();
  return <AdminShell><h1 className="mb-6 text-3xl font-black">Users</h1><div className="overflow-x-auto rounded-2xl border"><table className="min-w-full text-sm"><thead><tr className="border-b"><th className="p-4 text-left">F.I.O</th><th className="p-4 text-left">Email</th><th className="p-4 text-left">Role</th><th className="p-4 text-left">Face</th></tr></thead><tbody>{users.map((u: any) => <tr key={u._id} className="border-b"><td className="p-4">{u.fullName}</td><td className="p-4">{u.email}</td><td className="p-4">{u.role}</td><td className="p-4">{u.faceRegistered ? 'Yes' : 'No'}</td></tr>)}</tbody></table></div></AdminShell>;
}
