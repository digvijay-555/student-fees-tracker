"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddStudentForm({
  token,
}: {
  token?: string;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    class: "",
    section: "",
    parentContact: "",
  });

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    setLoading(false);

    if (res.ok) {
      setForm({
        name: "",
        rollNo: "",
        class: "",
        section: "",
        parentContact: "",
      });
      dialogRef.current?.close();
      router.refresh();
    } else {
      alert("Failed to add student");
    }
  }

  return (
    <>
      {/* Open dialog */}
      <button
        onClick={() => dialogRef.current?.showModal()}
        className="px-4 py-2 rounded
                   bg-blue-600 text-white
                   hover:bg-blue-700"
      >
        Add Student
      </button>

      {/* Dialog */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            dialogRef.current.close();
          }
        }}
        className="rounded-lg p-0
                   bg-transparent
                   backdrop:bg-black/60
                   fixed top-1/2 left-1/2
                   -translate-x-1/2 -translate-y-1/2"
      >
        <form
          onSubmit={handleSubmit}
          className="relative w-full max-w-md p-6 rounded-lg
                     bg-[var(--card)]
                     text-[var(--foreground)]
                     border border-[var(--border)]
                     shadow-lg space-y-4"
        >
          {/* Close */}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="absolute top-3 right-3 w-7 h-7
                       flex items-center justify-center
                       rounded-full
                       bg-red-600 text-white
                       hover:bg-red-700"
          >
            ✕
          </button>

          <h2 className="text-lg font-semibold">
            Add Student
          </h2>

          <input
            placeholder="Student Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
            className="input"
          />

          <input
            placeholder="Roll Number"
            value={form.rollNo}
            onChange={(e) =>
              setForm({ ...form, rollNo: e.target.value })
            }
            required
            className="input"
          />

          <input
            placeholder="Class"
            value={form.class}
            onChange={(e) =>
              setForm({ ...form, class: e.target.value })
            }
            required
            className="input"
          />

          <input
            placeholder="Section (optional)"
            value={form.section}
            onChange={(e) =>
              setForm({ ...form, section: e.target.value })
            }
            className="input"
          />

          <input
            placeholder="Parent Contact (optional)"
            value={form.parentContact}
            onChange={(e) =>
              setForm({
                ...form,
                parentContact: e.target.value,
              })
            }
            className="input"
          />

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Adding..." : "Add Student"}
          </button>
        </form>
      </dialog>
    </>
  );
}
