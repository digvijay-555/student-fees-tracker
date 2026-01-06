// "use client";

// import { useRouter } from "next/navigation";

// type Expense = {
//   _id: string;
//   amount: number;
//   category: string;
//   note?: string;
//   date: string;
// };

// export default function ExpenseList({
//   expenses,
//   token,
// }: {
//   expenses: Expense[];
//   token?: string;
// }) {
//   const router = useRouter();

//   async function deleteExpense(id: string, token?: string) {
//     const res = await fetch(`/api/expense?id=${id}`, {
//       method: "DELETE",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     if (res.ok) {
//       router.refresh();
//     } else {
//       alert("Failed to delete expense");
//     }
//   }

//   if (expenses.length === 0) {
//     return (
//       <p className="text-[var(--foreground)] opacity-60">
//         No expenses yet.
//       </p>
//     );
//   }

//   return (
//     <div
//       className="rounded-lg
//                  bg-[var(--card)]
//                  border border-[var(--border)]
//                  shadow-sm"
//     >
//       {expenses.map((e) => (
//         <div
//           key={e._id}
//           className="flex justify-between items-center p-4
//                      border-b border-[var(--border)]
//                      last:border-b-0
//                      hover:bg-white/5 transition"
//         >
//           {/* Left */}
//           <div>
//             <p className="font-medium">
//               {e.category}
//             </p>

//             <p className="text-sm opacity-60">
//               {new Date(e.date).toDateString()}
//             </p>

//             {e.note && (
//               <p className="text-sm opacity-80">
//                 {e.note}
//               </p>
//             )}
//           </div>

//           {/* Right */}
//           <div className="flex items-center gap-4">
//             <span className="font-bold text-red-500">
//               ₹{e.amount}
//             </span>

//             <button
//               onClick={() => deleteExpense(e._id, token)}
//               className="text-red-500 hover:underline"
//             >
//               Delete
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
"use client";

import { useRouter } from "next/navigation";

type Fee = {
  _id: string;
  amount: number;
  feeType: string;
  note?: string;
  paymentDate: string;
  status: "paid" | "partial" | "unpaid";
  student: {
    name: string;
    rollNo: string;
  };
};

export default function FeeList({
  fees,
  token,
}: {
  fees: Fee[];
  token?: string;
}) {
  const router = useRouter();

  async function deleteFee(id: string, token?: string) {
    const res = await fetch(`/api/fees?id=${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      router.refresh();
    } else {
      alert("Failed to delete fee record");
    }
  }

  if (fees.length === 0) {
    return (
      <p className="text-[var(--foreground)] opacity-60">
        No fees recorded yet.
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
      {fees.map((f) => (
        <div
          key={f._id}
          className="flex justify-between items-center p-4
                     border-b border-[var(--border)]
                     last:border-b-0
                     hover:bg-white/5 transition"
        >
          {/* Left */}
          <div>
            <p className="font-medium">
              {f.feeType}
            </p>

            <p className="text-sm opacity-70">
              {f.student.name} ({f.student.rollNo})
            </p>

            <p className="text-sm opacity-60">
              {new Date(f.paymentDate).toDateString()}
            </p>

            {f.note && (
              <p className="text-sm opacity-80">
                {f.note}
              </p>
            )}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <span
              className={`font-semibold ${
                f.status === "paid"
                  ? "text-green-500"
                  : f.status === "partial"
                  ? "text-yellow-500"
                  : "text-red-500"
              }`}
            >
              ₹{f.amount}
            </span>

            <button
              onClick={() => deleteFee(f._id, token)}
              className="text-red-500 hover:underline"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
