import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { orderSchema } from '@/lib/validators';
import { getAuthSession } from '@/lib/session';
import Product from '@/models/Product';
import Order from '@/models/Order';

export async function GET() {
  const session = await getAuthSession();
  if (!session?.user) return fail('Unauthorized', 401);
  await connectDB();
  const orders = await Order.find(session.user.role === 'admin' ? {} : { user: session.user.id }).sort({ createdAt: -1 });
  return ok(orders);
}

export async function POST(req: Request) {
  const session = await getAuthSession();
  if (!session?.user) return fail('Unauthorized', 401);
  try {
    const body = orderSchema.parse(await req.json());
    await connectDB();
    const items = [];
    let totalPrice = 0;
    for (const line of body.items) {
      const product = await Product.findById(line.productId);
      if (!product) return fail('Mahsulot topilmadi', 404);
      if (product.stock < line.quantity) return fail(`${product.name} uchun stock yetarli emas`, 400);
      product.stock -= line.quantity;
      product.soldCount += line.quantity;
      await product.save();
      items.push({ product: product._id, name: product.name, sku: product.sku, image: product.images[0], price: product.price, quantity: line.quantity });
      totalPrice += product.price * line.quantity;
    }
    const order = await Order.create({ user: session.user.id, items, totalPrice, phone: body.phone, address: body.address, note: body.note });
    return ok(order, 201);
  } catch (e: any) {
    return fail(e.message || 'Order create xatosi');
  }
}
