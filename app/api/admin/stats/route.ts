import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { getAuthSession } from '@/lib/session';
import Product from '@/models/Product';
import Order from '@/models/Order';
import User from '@/models/User';

export async function GET() {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') return fail('Unauthorized', 401);
  await connectDB();
  const [products, orders, users] = await Promise.all([Product.countDocuments(), Order.countDocuments(), User.countDocuments()]);
  return ok({ products, orders, users });
}
