import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { productSchema } from '@/lib/validators';
import { getAuthSession } from '@/lib/session';
import Product from '@/models/Product';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const product = await Product.findById(params.id);
  if (!product) return fail('Not found', 404);
  return ok(product);
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') return fail('Unauthorized', 401);
  try {
    const body = productSchema.partial().parse(await req.json());
    await connectDB();
    const product = await Product.findByIdAndUpdate(params.id, body, { new: true });
    return ok(product);
  } catch (e: any) {
    return fail(e.message || 'Update xatosi');
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') return fail('Unauthorized', 401);
  await connectDB();
  await Product.findByIdAndDelete(params.id);
  return ok({ deleted: true });
}
