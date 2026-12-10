
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Student Study Hub
      </h1>

      <p className="mt-2 text-gray-700 dark:text-gray-200">
        Share and find study notes easily.
      </p>

      <div className="mt-6">
        <Link
          href="/login"
          className="inline-block bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          Login
        </Link>
      </div>
    </main>
  );
}
