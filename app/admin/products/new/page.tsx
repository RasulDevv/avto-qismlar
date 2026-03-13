import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/admin-shell';
import { ProductForm } from '@/components/admin/product-form';
import { getAuthSession } from '@/lib/session';

export default async function NewProductPage() {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') redirect('/login');
  return <AdminShell><h1 className="mb-6 text-3xl font-black">Product CRUD</h1><ProductForm /></AdminShell>;
}
