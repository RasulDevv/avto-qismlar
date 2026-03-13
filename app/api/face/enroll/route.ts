import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { faceSchema } from '@/lib/validators';
import { getAuthSession } from '@/lib/session';
import User from '@/models/User';

export async function POST(req: Request) {
  const session = await getAuthSession();
  if (!session?.user) return fail('Unauthorized', 401);
  try {
    const body = faceSchema.parse(await req.json());
    await connectDB();
    const user = await User.findByIdAndUpdate(session.user.id, { faceData: { descriptor: body.descriptor, updatedAt: new Date() }, faceRegistered: true }, { new: true });
    return ok({ id: user?.id, faceRegistered: true });
  } catch (e: any) {
    return fail(e.message || 'Face enrollment xatosi');
  }
}
