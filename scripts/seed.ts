import { hash } from 'bcryptjs';
import { connectDB } from '../lib/mongodb';
import Category from '../models/Category';
import Product from '../models/Product';
import User from '../models/User';
import Order from '../models/Order';
import { slugify } from '../lib/utils';

const categories = [
  'Dvigatel qismlari', 'Tormoz tizimi', 'Filtrlar', 'Moy va suyuqliklar', 'Elektr jihozlari', 'Kuzov qismlari', 'G‘ildirak va shinalar', 'Salon aksessuarlari', 'Yoritish tizimi', 'Sovutish tizimi', 'Osma va rul boshqaruvi'
].map((name, i) => ({ name, slug: slugify(name), description: `${name} uchun professional va ishonchli ehtiyot qismlar`, image: `https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=80&sig=${i}` }));

const products = Array.from({ length: 24 }).map((_, i) => {
  const category = categories[i % categories.length].name;
  return {
    name: `${category} ${i + 1}`,
    slug: slugify(`${category}-${i + 1}`),
    sku: `SKU-${1000 + i}`,
    category,
    brand: ['Bosch', 'Toyota', 'GM', 'Mobil', 'Michelin', 'Osram'][i % 6],
    price: 120000 + i * 45000,
    stock: 3 + (i % 9),
    description: `${category} uchun sifatli, uzoq muddat ishlaydigan va ishonchli mahsulot. Professional servislar va yakka xaridorlar uchun mos variant.`,
    shortDescription: `Premium ${category.toLowerCase()} mahsuloti`,
    images: [`https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80&sig=${i}`],
    isAvailable: true,
    discount: i % 5 === 0 ? 10 : 0,
    featured: i % 4 === 0,
    soldCount: i * 2
  };
});

async function run() {
  await connectDB();
  await Promise.all([Category.deleteMany({}), Product.deleteMany({}), User.deleteMany({}), Order.deleteMany({})]);
  const createdCategories = await Category.insertMany(categories);
  const createdProducts = await Product.insertMany(products);

  const adminFace = process.env.ADMIN_FACE_DESCRIPTOR_JSON ? JSON.parse(process.env.ADMIN_FACE_DESCRIPTOR_JSON) : [];
  const admin = await User.create({
    fullName: 'Admin User',
    email: 'admin@autopartspro.uz',
    phone: '+998901234567',
    password: await hash('Admin123!', 12),
    role: 'admin',
    faceData: adminFace.length ? { descriptor: adminFace, updatedAt: new Date() } : undefined,
    faceRegistered: adminFace.length > 0
  });

  const user1 = await User.create({ fullName: 'Ali Valiyev', email: 'ali@example.com', phone: '+998900000001', password: await hash('User123!', 12), role: 'user' });
  const user2 = await User.create({ fullName: 'Vali Aliyev', email: 'vali@example.com', phone: '+998900000002', password: await hash('User123!', 12), role: 'user' });

  await Order.insertMany([
    {
      user: user1._id,
      items: [{ product: createdProducts[0]._id, name: createdProducts[0].name, sku: createdProducts[0].sku, image: createdProducts[0].images[0], price: createdProducts[0].price, quantity: 2 }],
      totalPrice: createdProducts[0].price * 2,
      phone: user1.phone,
      address: 'Toshkent, Chilonzor',
      note: 'Tez yetkazish',
      status: 'yangi'
    },
    {
      user: user2._id,
      items: [{ product: createdProducts[1]._id, name: createdProducts[1].name, sku: createdProducts[1].sku, image: createdProducts[1].images[0], price: createdProducts[1].price, quantity: 1 }],
      totalPrice: createdProducts[1].price,
      phone: user2.phone,
      address: 'Toshkent, Yunusobod',
      note: '',
      status: 'tasdiqlangan'
    }
  ]);

  console.log('Seed completed', { categories: createdCategories.length, products: createdProducts.length, admin: admin.email });
}

run().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
