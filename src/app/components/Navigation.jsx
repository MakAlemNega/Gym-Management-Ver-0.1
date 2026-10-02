import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Clicking the gym name always returns the user to the homepage */}
        <Link href="/" className="text-xl font-bold">
          Gym Management
        </Link>

        {/* Navigation links are hidden on small screens */}
        <div className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm hover:text-gray-600">
            Home
          </Link>

          <Link href="/members" className="text-sm hover:text-gray-600">
            Members
          </Link>

          <Link href="/classes" className="text-sm hover:text-gray-600">
            Classes
          </Link>

          <Link href="/about" className="text-sm hover:text-gray-600">
            About
          </Link>
        </div>

        {/* Temporary mobile indicator */}
        <div className="md:hidden">
          <span className="text-xl">☰</span>
        </div>
      </div>
    </nav>
  );
}
