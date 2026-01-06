// "use client";

// import { useState, useRef } from "react";
// import { useRouter } from "next/navigation";

// export default function AddExpenseForm({ token }: { token?: string }) {
//   const router = useRouter();
//   const dialogRef = useRef<HTMLDialogElement | null>(null);

//   const [amount, setAmount] = useState("");
//   const [category, setCategory] = useState("");
//   const [note, setNote] = useState("");
//   const [date, setDate] = useState("");
//   const [loading, setLoading] = useState(false);

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     setLoading(true);

//     const res = await fetch("/api/expense", {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         amount: Number(amount),
//         category,
//         note,
//         date,
//       }),
//     });

//     setLoading(false);

//     if (res.ok) {
//       setAmount("");
//       setCategory("");
//       setNote("");
//       setDate("");
//       dialogRef.current?.close();
//       router.refresh();
//     } else {
//       alert("Failed to add expense");
//     }
//   }

//   return (
//     <>
//       {/* Open dialog button */}
//       <button
//         onClick={() => dialogRef.current?.showModal()}
//         className="px-4 py-2 rounded
//                    bg-blue-600 text-white
//                    hover:bg-blue-700"
//       >
//         Add Expense
//       </button>

//       {/* Dialog */}
//       <dialog
//         ref={dialogRef}
//         onClick={(e) => {
//           if (e.target === dialogRef.current) {
//             dialogRef.current.close();
//           }
//         }}
//         className="rounded-lg p-0
//                    bg-transparent
//                    backdrop:bg-black/60
//                    fixed top-1/2 left-1/2
//                    -translate-x-1/2 -translate-y-1/2"
//       >
//         {/* Card */}
//         <form
//           onSubmit={handleSubmit}
//           className="relative w-full max-w-md p-6 rounded-lg
//                      bg-[var(--card)]
//                      text-[var(--foreground)]
//                      border border-[var(--border)]
//                      shadow-lg space-y-4"
//         >
//           {/* Close button */}
//           <button
//             type="button"
//             onClick={() => dialogRef.current?.close()}
//             className="absolute top-3 right-3 w-7 h-7
//                        flex items-center justify-center
//                        rounded-full
//                        bg-red-600 text-white
//                        hover:bg-red-700"
//             aria-label="Close"
//           >
//             ✕
//           </button>

//           <h2 className="text-lg font-semibold">
//             Add Expense
//           </h2>

//           <input
//             type="number"
//             placeholder="Amount"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             required
//             className="w-full p-2 rounded
//                        bg-[var(--background)]
//                        text-[var(--foreground)]
//                        border border-[var(--border)]
//                        focus:outline-none focus:ring-2
//                        focus:ring-blue-500"
//           />

//           <input
//             type="text"
//             placeholder="Category (Food, Travel...)"
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             required
//             className="w-full p-2 rounded
//                        bg-[var(--background)]
//                        text-[var(--foreground)]
//                        border border-[var(--border)]
//                        focus:outline-none focus:ring-2
//                        focus:ring-blue-500"
//           />

//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             required
//             className="w-full p-2 rounded
//                        bg-[var(--background)]
//                        text-[var(--foreground)]
//                        border border-[var(--border)]
//                        focus:outline-none focus:ring-2
//                        focus:ring-blue-500"
//           />

//           <input
//             type="text"
//             placeholder="Note (optional)"
//             value={note}
//             onChange={(e) => setNote(e.target.value)}
//             className="w-full p-2 rounded
//                        bg-[var(--background)]
//                        text-[var(--foreground)]
//                        border border-[var(--border)]
//                        focus:outline-none focus:ring-2
//                        focus:ring-blue-500"
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 rounded
//                        bg-blue-600 text-white
//                        hover:bg-blue-700
//                        disabled:opacity-60"
//           >
//             {loading ? "Adding..." : "Add Expense"}
//           </button>
//         </form>
//       </dialog>
//     </>
//   );
// }


"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

type Student = {
  _id: string;
  name: string;
  rollNo: string;
};

export default function AddFeeForm({
  token,
  students,
}: {
  token?: string;
  students: Student[];
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const [studentId, setStudentId] = useState("");
  const [feeType, setFeeType] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/fees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        studentId,
        feeType,
        amount: Number(amount),
        paymentDate,
        note,
      }),
    });

    setLoading(false);

    if (res.ok) {
      setStudentId("");
      setFeeType("");
      setAmount("");
      setPaymentDate("");
      setNote("");
      dialogRef.current?.close();
      router.refresh();
    } else {
      alert("Failed to add fee");
    }
  }

  return (
    <>
      {/* Open dialog button */}
      <button
        onClick={() => dialogRef.current?.showModal()}
        className="px-4 py-2 rounded
                   bg-blue-600 text-white
                   hover:bg-blue-700"
      >
        Add Fee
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
        {/* Card */}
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
            Add Fee Payment
          </h2>

          {/* Student */}
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
            className="w-full p-2 rounded
                       bg-[var(--background)]
                       text-[var(--foreground)]
                       border border-[var(--border)]"
          >
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name} ({s.rollNo})
              </option>
            ))}
          </select>

          {/* Fee Type */}
          <input
            type="text"
            placeholder="Fee Type (Tuition, Exam, Bus...)"
            value={feeType}
            onChange={(e) => setFeeType(e.target.value)}
            required
            className="w-full p-2 rounded
                       bg-[var(--background)]
                       border border-[var(--border)]"
          />

          {/* Amount */}
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="w-full p-2 rounded
                       bg-[var(--background)]
                       border border-[var(--border)]"
          />

          {/* Date */}
          <input
            type="date"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
            required
            className="w-full p-2 rounded
                       bg-[var(--background)]
                       border border-[var(--border)]"
          />

          {/* Note */}
          <input
            type="text"
            placeholder="Note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full p-2 rounded
                       bg-[var(--background)]
                       border border-[var(--border)]"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded
                       bg-blue-600 text-white
                       hover:bg-blue-700
                       disabled:opacity-60"
          >
            {loading ? "Adding..." : "Add Fee"}
          </button>
        </form>
      </dialog>
    </>
  );
}
