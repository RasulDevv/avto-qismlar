import { hash } from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { registerSchema } from '@/lib/validators';
import User from '@/models/User';

export async function POST(req: Request) {
  try {
    const body = registerSchema.parse(await req.json());
    await connectDB();
    const exists = await User.findOne({ email: body.email.toLowerCase() });
    if (exists) return fail('Bu email allaqachon mavjud', 409);
    const user = await User.create({ ...body, email: body.email.toLowerCase(), password: await hash(body.password, 12) });
    return ok({ id: user.id }, 201);
  } catch (e: any) {
    return fail(e.message || 'Register xatosi');
  }
}
