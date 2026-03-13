import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(7),
  password: z.string().min(6)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  faceToken: z.string().optional()
});

export const categorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  image: z.string().optional().default('')
});

export const productSchema = z.object({
  name: z.string().min(3),
  slug: z.string().min(3),
  sku: z.string().min(3),
  category: z.string().min(2),
  brand: z.string().min(2),
  price: z.coerce.number().min(0),
  stock: z.coerce.number().min(0),
  description: z.string().min(20),
  shortDescription: z.string().min(10),
  images: z.array(z.string()).default([]),
  isAvailable: z.coerce.boolean().default(true),
  discount: z.coerce.number().min(0).default(0),
  featured: z.coerce.boolean().default(false)
});

export const orderSchema = z.object({
  fullName: z.string().min(3),
  phone: z.string().min(7),
  address: z.string().min(10),
  note: z.string().optional().default(''),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().min(1)
  })).min(1)
});

export const faceSchema = z.object({
  descriptor: z.array(z.number()).length(128),
  userId: z.string().optional()
});
