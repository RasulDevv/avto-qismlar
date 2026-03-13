import { connectDB } from '@/lib/mongodb';
import { ok, fail } from '@/lib/api-response';
import { isFaceMatch } from '@/lib/face';
import { createFaceToken } from '@/lib/face-token';
import { checkRateLimit } from '@/lib/rate-limit';
import User from '@/models/User';

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || 'local';
  const limit = checkRateLimit(`face:${ip}`, 20, 10 * 60 * 1000);
  if (!limit.ok) return fail('Juda ko‘p urinish, keyinroq urinib ko‘ring', 429);
  try {
    const body = await req.json();
    await connectDB();
    const user = await User.findOne({ email: body.email?.toLowerCase() }).select('+faceData');
    if (!user || !user.faceData?.descriptor?.length) return fail('Face enrollment topilmadi', 404);
    const matched = isFaceMatch(body.descriptor, user.faceData.descriptor, Number(process.env.FACE_MATCH_THRESHOLD || 0.55));
    if (!matched) return fail('Yuz mos kelmadi', 401);
    const faceToken = createFaceToken(user.id);
    return ok({ faceToken });
  } catch (e: any) {
    return fail(e.message || 'Face verification xatosi');
  }
}
