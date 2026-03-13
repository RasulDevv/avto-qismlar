import Link from 'next/link';

export default function NotFound() {
  return <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center"><h1 className="text-6xl font-black">404</h1><p className="mt-3 text-zinc-500">Sahifa topilmadi</p><Link href="/" className="mt-6 rounded-xl bg-brand px-4 py-2 text-white">Bosh sahifaga qaytish</Link></div>;
}
