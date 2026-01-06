import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

/* ---------- COMPONENTS ---------- */
import AddStudentForm from "./components/AddStudentForm";
import StudentList from "./components/StudentList";

/* ---------- API HELPERS ---------- */

async function getStudents(token: string) {
  const res = await fetch(
    `${process.env.NEXTAUTH_URL}/api/students`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch students");
  }

  return res.json();
}

/* ---------- PAGE ---------- */

export default async function StudentsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const token = (session as any).appToken;
  const students = await getStudents(token);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Students
        </h1>

        <AddStudentForm token={token} />
      </div>

      <p className="text-sm opacity-70">
        Manage your students and their fee records
      </p>

      {/* Student List */}
      <StudentList
        students={students}
        token={token}
      />
    </div>
  );
}
