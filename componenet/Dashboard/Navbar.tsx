import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-zinc-900 dark:bg-black p-4">
      <ul className="flex justify-between items-center">
        <li>
          <Link href="/admin/dashboard" className="text-lg font-bold text-white">
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/admin/users" className="text-lg font-bold text-white">
            Users
          </Link>
        </li>
        <li>
          <Link href="/admin/products" className="text-lg font-bold text-white">
            Products
          </Link>
        </li>
        <li>
          <Link href="/admin/orders" className="text-lg font-bold text-white">
            Orders
          </Link>
        </li>
        <li>
          <Link href="/admin/logout" className="text-lg font-bold text-white">
            Logout
          </Link>
        </li>
      </ul>
    </nav>
  );
}

//Comment: Added admin-specific links and adjusted styling for dashboard context