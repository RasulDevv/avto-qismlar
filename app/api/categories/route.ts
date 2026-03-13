import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { categorySchema } from '@/lib/validators';
import { getAuthSession } from '@/lib/session';
import Category from '@/models/Category';

export async function GET() {
  await connectDB();
  const categories = await Category.find().sort({ name: 1 });
  return ok(categories);
}

export async function POST(req: Request) {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') return fail('Unauthorized', 401);
  try {
    const body = categorySchema.parse(await req.json());
    await connectDB();
    const category = await Category.create(body);
    return ok(category, 201);
  } catch (e: any) {
    return fail(e.message || 'Category create xatosi');
  }
}
