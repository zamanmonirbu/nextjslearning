import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-[80%] bg-transparent backdrop-blur-md py-4">
      <ul className="flex justify-between items-center">
        <li>
          <Link href="/" className="text-lg font-bold text-white">
            Home
          </Link>
        </li>
        <li>
          <Link href="/about" className="text-lg font-bold text-white">
            About
          </Link>
        </li>
        <li>
          <Link href="/contact" className="text-lg font-bold text-white">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

