import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-black tracking-wide">
      <span className="rounded-lg bg-brand px-2 py-1 text-white">AUTO</span>
      <span>PARTS PRO</span>
    </Link>
  );
}
