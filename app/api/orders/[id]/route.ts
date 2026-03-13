import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { getAuthSession } from '@/lib/session';
import Order from '@/models/Order';

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') return fail('Unauthorized', 401);
  const body = await req.json();
  await connectDB();
  const order = await Order.findByIdAndUpdate(params.id, { status: body.status }, { new: true });
  return ok(order);
}
