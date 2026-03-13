import Link from 'next/link';
import { Container } from '@/components/shared/container';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-200 py-10 dark:border-zinc-800">
      <Container>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-3 text-lg font-bold">AutoParts Pro</h3>
            <p className="text-sm text-zinc-500">Professional avtomobil qismlari do‘koni uchun zamonaviy full-stack platforma.</p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Sahifalar</h4>
            <div className="flex flex-col gap-2 text-sm text-zinc-500">
              <Link href="/products">Mahsulotlar</Link>
              <Link href="/cart">Savat</Link>
              <Link href="/checkout">Checkout</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Aloqa</h4>
            <p className="text-sm text-zinc-500">+998 90 123 45 67</p>
            <p className="text-sm text-zinc-500">support@autopartspro.uz</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
