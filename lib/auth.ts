import CredentialsProvider from 'next-auth/providers/credentials';
import { compare } from 'bcryptjs';
import type { NextAuthOptions } from 'next-auth';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { verifyFaceToken } from '@/lib/face-token';

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/login'
  },
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
        faceToken: { label: 'Face Token', type: 'text' }
      },
      async authorize(credentials) {
        await connectDB();
        const email = credentials?.email?.toLowerCase().trim();
        const password = credentials?.password || '';
        const faceToken = credentials?.faceToken || '';

        const user = await User.findOne({ email }).select('+password +faceData');
        if (!user) throw new Error('Email yoki parol noto‘g‘ri');

        const ok = await compare(password, user.password);
        if (!ok) throw new Error('Email yoki parol noto‘g‘ri');

        if (user.role === 'admin') {
          if (!user.faceRegistered || !user.faceData?.descriptor?.length) {
            throw new Error('Admin uchun face enrollment qilinmagan');
          }
          const faceValid = verifyFaceToken(faceToken, user.id);
          if (!faceValid) throw new Error('Admin uchun face verification majburiy');
          user.lastFaceVerifiedAt = new Date();
          await user.save();
        }

        return {
          id: user.id,
          email: user.email,
          name: user.fullName,
          role: user.role,
          faceRegistered: user.faceRegistered
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.faceRegistered = user.faceRegistered;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as 'user' | 'admin';
        session.user.faceRegistered = token.faceRegistered as boolean;
      }
      return session;
    }
  }
};
