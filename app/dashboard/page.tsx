
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="p-6">
      <div className="flex justify-between items-center border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome {session.user?.name}
        </h1>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800">
            Logout
          </button>
        </form>
      </div>

      <div className="mt-6">
        <p className="text-gray-800 dark:text-gray-200">
          {session.user?.email}
        </p>
      </div>
    </main>
  );
}
