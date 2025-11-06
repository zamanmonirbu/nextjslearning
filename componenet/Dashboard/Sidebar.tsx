import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-900 dark:bg-black p-4">
      <h2 className="text-lg font-bold text-zinc-500 dark:text-zinc-100">
        Admin Dashboard
      </h2>
      <nav className="mt-6">
        <ul className="flex flex-col gap-4">
          <li>
            <Link href="/admin/dashboard" className="text-lg font-bold text-zinc-500 dark:text-zinc-100">
              Dashboard
            </Link>
          </li>
          <li>
            <Link href="/admin/users" className="text-lg font-bold text-zinc-500 dark:text-zinc-100">
              Users
            </Link>
          </li>
          <li>
            <Link href="/admin/products" className="text-lg font-bold text-zinc-500 dark:text-zinc-100">
              Products
            </Link>
          </li>
          <li>
            <Link href="/admin/orders" className="text-lg font-bold text-zinc-500 dark:text-zinc-100">
              Orders
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
