
import Link from "next/link";
import { auth } from "@/auth";

export default async function Navbar() {
  const session = await auth();

  // If NOT logged in, show nothing
  if (!session) return null;

  return (
    <nav
      aria-label="Main navigation"
      className="flex justify-between items-center p-4 border-b border-gray-300 dark:border-gray-700"
    >
      {/* LINKS ONLY FOR LOGGED-IN USERS */}
      <div className="flex gap-4 font-semibold">
        <Link
          href="/dashboard"
          className="text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          Dashboard
        </Link>

        <Link
          href="/notes"
          className="text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          Notes
        </Link>
      </div>
    </nav>
  );
}
