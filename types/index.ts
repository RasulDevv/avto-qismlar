import { DefaultSession } from 'next-auth';

export type Role = 'user' | 'admin';
export type OrderStatus = 'yangi' | 'tasdiqlangan' | 'yetkazilmoqda' | 'yakunlangan' | 'bekor qilingan';

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  stock: number;
  sku: string;
}

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: Role;
      faceRegistered?: boolean;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    role: Role;
    faceRegistered?: boolean;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    role?: Role;
    faceRegistered?: boolean;
  }
}
