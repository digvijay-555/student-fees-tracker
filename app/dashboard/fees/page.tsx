import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import FeeList from "@/app/dashboard/components/FeeList";
import { authOptions } from "@/lib/auth";

async function getFees(token: string) {
  const res = await fetch(
    `${process.env.NEXTAUTH_URL}/api/fees`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch fees");
  }

  return res.json();
}

export default async function FeesPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const token = (session as any).appToken;
  const fees = await getFees(token);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        Fees History
      </h1>

      <p className="text-sm opacity-70">
        Logged in as {session.user.email}
      </p>

      <div className="mt-6">
        <FeeList fees={fees} token={token} />
      </div>
    </div>
  );
}
