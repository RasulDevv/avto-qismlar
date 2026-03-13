import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/shared/container';

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200 bg-zinc-950 text-white dark:border-zinc-800">
      <div className="absolute inset-0 bg-hero-grid bg-[size:24px_24px] opacity-20" />
      <Container>
        <div className="grid min-h-[70vh] items-center gap-10 py-20 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm">Original va sifatli avtomobil qismlari</span>
            <h1 className="text-5xl font-black leading-tight md:text-6xl">Avtomobilingiz uchun kerakli barcha ehtiyot qismlar bitta joyda.</h1>
            <p className="max-w-xl text-zinc-300">Professional qidiruv, kuchli admin panel, real-time savat, buyurtma boshqaruvi va admin face verification bilan zamonaviy e-commerce platforma.</p>
            <div className="flex gap-4">
              <Link href="/products"><Button>Mahsulotlarni ko‘rish</Button></Link>
              <Link href="/admin"><Button className="bg-white text-black">Admin dashboard</Button></Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="grid gap-4 md:grid-cols-2">
              {['Dvigatel', 'Tormoz', 'Filtrlar', 'Yoritish'].map((item) => (
                <div key={item} className="rounded-2xl bg-white/10 p-6">
                  <p className="text-xl font-bold">{item}</p>
                  <p className="mt-2 text-sm text-zinc-300">Premium OEM va aftermarket variantlar.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
