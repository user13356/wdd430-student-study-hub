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
        <h1 className="text-2xl font-bold">
          Welcome {session.user?.name}
        </h1>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button className="bg-red-500 text-white px-4 py-2 rounded">
            Logout
          </button>
        </form>
      </div>

      <div className="mt-6">
        <p className="text-gray-600">
          {session.user?.email}
        </p>
      </div>
    </main>
  );
}