'use client';

import Link from 'next/link';
import { Menu, ShoppingCart, User } from 'lucide-react';
import { useState } from 'react';
import { Logo } from '@/components/shared/logo';
import { useCartStore } from '@/store/cart-store';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const items = useCartStore((s) => s.items);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/">Bosh sahifa</Link>
          <Link href="/products">Mahsulotlar</Link>
          <Link href="/cart">Savat</Link>
          <Link href="/account">Kabinet</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/cart" className="relative"><ShoppingCart size={20} /><span className="absolute -right-2 -top-2 rounded-full bg-brand px-1.5 text-[10px] text-white">{items.length}</span></Link>
          <Link href="/account"><User size={20} /></Link>
          <button className="md:hidden" onClick={() => setOpen(!open)}><Menu size={20} /></button>
        </div>
      </div>
      {open && (
        <div className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-col gap-3">
            <Link href="/">Bosh sahifa</Link>
            <Link href="/products">Mahsulotlar</Link>
            <Link href="/cart">Savat</Link>
            <Link href="/account">Kabinet</Link>
          </div>
        </div>
      )}
    </header>
  );
}
