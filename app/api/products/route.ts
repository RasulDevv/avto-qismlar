import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { productSchema } from '@/lib/validators';
import { getAuthSession } from '@/lib/session';
import Product from '@/models/Product';

export async function GET() {
  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 });
  return ok(products);
}

export async function POST(req: Request) {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== 'admin') return fail('Unauthorized', 401);
  try {
    const body = productSchema.parse(await req.json());
    await connectDB();
    const product = await Product.create(body);
    return ok(product, 201);
  } catch (e: any) {
    return fail(e.message || 'Product create xatosi');
  }
}
