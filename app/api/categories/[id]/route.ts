import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { categorySchema } from '@/lib/validators';
import { getAuthSession } from '@/lib/session';
import Category from '@/models/Category';

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') return fail('Unauthorized', 401);
  try {
    const body = categorySchema.partial().parse(await req.json());
    await connectDB();
    const category = await Category.findByIdAndUpdate(params.id, body, { new: true });
    return ok(category);
  } catch (e: any) {
    return fail(e.message || 'Category update xatosi');
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') return fail('Unauthorized', 401);
  await connectDB();
  await Category.findByIdAndDelete(params.id);
  return ok({ deleted: true });
}
