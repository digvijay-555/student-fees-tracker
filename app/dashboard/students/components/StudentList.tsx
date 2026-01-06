"use client";

import { useRouter } from "next/navigation";

type Student = {
  _id: string;
  name: string;
  rollNo: string;
  class: string;
  section?: string;
  parentContact?: string;
};

export default function StudentList({
  students,
  token,
}: {
  students: Student[];
  token?: string;
}) {
  const router = useRouter();

  async function deleteStudent(id: string) {
    const res = await fetch(`/api/students?id=${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      router.refresh();
    } else {
      alert("Failed to delete student");
    }
  }

  if (students.length === 0) {
    return (
      <p className="opacity-60">
        No students added yet.
      </p>
    );
  }

  return (
    <div
      className="rounded-lg
                 bg-[var(--card)]
                 border border-[var(--border)]
                 shadow-sm"
    >
      {students.map((s) => (
        <div
          key={s._id}
          className="flex justify-between items-center p-4
                     border-b border-[var(--border)]
                     last:border-b-0
                     hover:bg-white/5 transition"
        >
          {/* Left */}
          <div>
            <p className="font-medium">
              {s.name}
            </p>

            <p className="text-sm opacity-70">
              Roll No: {s.rollNo} • Class {s.class}
              {s.section ? `-${s.section}` : ""}
            </p>

            {s.parentContact && (
              <p className="text-sm opacity-60">
                Parent: {s.parentContact}
              </p>
            )}
          </div>

          {/* Right */}
          <button
            onClick={() => deleteStudent(s._id)}
            className="text-red-500 hover:underline"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
