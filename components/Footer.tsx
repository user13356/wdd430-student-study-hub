
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Copyright Information */}
        <p className="text-sm text-gray-600 text-center">
          © {new Date().getFullYear()} Student Study Hub.
          All rights reserved.
        </p>

        {/* Navigation Links */}
        <nav className="flex gap-5 text-sm font-semibold">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/dashboard"
            className="text-gray-700 hover:text-blue-600"
          >
            Dashboard
          </Link>

          <Link
            href="/notes"
            className="text-gray-700 hover:text-blue-600"
          >
            Notes
          </Link>
        </nav>

      </div>
    </footer>
  );
}
