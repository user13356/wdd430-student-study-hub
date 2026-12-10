
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-gray-300 bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Copyright Information */}
        <p className="text-sm text-gray-800 text-center">
          © {new Date().getFullYear()} Student Study Hub.
          All rights reserved.
        </p>

        {/* Navigation Links */}
        <nav aria-label="Footer navigation" className="flex gap-5 text-sm font-semibold">
          <Link
            href="/"
            className="text-gray-800 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800"
          >
            Home
          </Link>

          <Link
            href="/dashboard"
            className="text-gray-800 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800"
          >
            Dashboard
          </Link>

          <Link
            href="/notes"
            className="text-gray-800 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800"
          >
            Notes
          </Link>
        </nav>

      </div>
    </footer>
  );
}
