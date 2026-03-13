import Link from 'next/link';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const nav = [
    ['Dashboard', '/admin'],
    ['Products', '/admin/products/new'],
    ['Categories', '/admin/categories'],
    ['Orders', '/admin/orders'],
    ['Users', '/admin/users']
  ];
  return (
    <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
      <aside className="border-r border-zinc-200 bg-zinc-950 p-6 text-white dark:border-zinc-800">
        <h2 className="mb-8 text-2xl font-black">Admin Panel</h2>
        <div className="space-y-2">
          {nav.map(([label, href]) => <Link className="block rounded-xl px-4 py-3 hover:bg-white/10" key={href} href={href}>{label}</Link>)}
        </div>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}
