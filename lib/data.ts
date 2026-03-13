import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';
import Category from '@/models/Category';
import Order from '@/models/Order';

export async function getHomeData() {
  await connectDB();
  const [categories, newest, featured, onSale, best] = await Promise.all([
    Category.find().sort({ createdAt: -1 }).lean(),
    Product.find().sort({ createdAt: -1 }).limit(8).lean(),
    Product.find({ featured: true }).limit(8).lean(),
    Product.find({ discount: { $gt: 0 } }).limit(8).lean(),
    Product.find().sort({ soldCount: -1 }).limit(8).lean()
  ]);
  return { categories, newest, featured, onSale, best };
}

export async function getProducts(params: any) {
  await connectDB();
  const page = Number(params.page || 1);
  const limit = 12;
  const query: any = {};
  if (params.q) query.name = { $regex: params.q, $options: 'i' };
  if (params.category) query.category = params.category;
  if (params.brand) query.brand = params.brand;
  if (params.inStock === 'true') query.stock = { $gt: 0 };
  if (params.min || params.max) query.price = { ...(params.min ? { $gte: Number(params.min) } : {}), ...(params.max ? { $lte: Number(params.max) } : {}) };
  const sortMap: any = {
    cheap: { price: 1 },
    expensive: { price: -1 },
    name: { name: 1 },
    newest: { createdAt: -1 }
  };
  const [products, total, brands, categories] = await Promise.all([
    Product.find(query).sort(sortMap[params.sort] || { createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Product.countDocuments(query),
    Product.distinct('brand'),
    Product.distinct('category')
  ]);
  return { products, total, page, pages: Math.ceil(total / limit), brands, categories };
}

export async function getProductBySlug(slug: string) {
  await connectDB();
  const product = await Product.findOne({ slug }).lean();
  const related = product ? await Product.find({ category: (product as any).category, _id: { $ne: (product as any)._id } }).limit(4).lean() : [];
  return { product, related };
}

export async function getOrdersByUser(userId: string) {
  await connectDB();
  return Order.find({ user: userId }).sort({ createdAt: -1 }).lean();
}
