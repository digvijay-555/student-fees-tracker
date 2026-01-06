// import { getServerSession } from "next-auth";

// import { redirect } from "next/navigation";
// import { authOptions } from "@/lib/auth";

// import SummaryCards from "./components/SummaryCards";
// import ExpenseList from "./components/FeeList";
// import AddExpenseForm from "./components/AddFeeForm";
// import ExpenseChart from "./components/ExpenseChart";
// import LogoutButton from "./components/LogoutButton";
// import TopExpenseList from "./components/TopExpenseList";
// import SendWhatsappButton from "./components/SendWhatsappButton";
// import DownloadPdfButton from "./components/DownloadPdfButton";

// /* ------------------ API HELPERS ------------------ */

// async function getExpenses(token: string) {
//   const res = await fetch(`${process.env.NEXTAUTH_URL}/api/expense`, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//     cache: "no-store",
//   });

//   if (!res.ok) throw new Error("Failed to fetch expenses");
//   return res.json();
// }

// async function getAnalytics(token: string) {
//   const res = await fetch(
//     `${process.env.NEXTAUTH_URL}/api/expense/analytics?month=12&year=2025`,
//     {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//       cache: "no-store",
//     }
//   );

//   if (!res.ok) throw new Error("Failed to fetch analytics");
//   return res.json();
// }

// /* ------------------ DASHBOARD ------------------ */

// export default async function DashboardPage() {
//   // ✅ Use NextAuth session (works for Google + credentials)
//   const session = await getServerSession(authOptions);
  

//   // 🔐 Protect route
//   if (!session) {
//     redirect("/login");
//   }

//   // ✅ Your app JWT (created after Google sign-in)
//   const token = session.appToken;

//   const analytics = await getAnalytics(token);
//   const expenses = await getExpenses(token);

//   return (
//     <div className="p-6 space-y-6">
      
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-bold">Expense Dashboard</h1>
//         {/* <LogoutButton /> */}
//       </div>

//       <p className="text-sm text-gray-600">
//         Logged in as {session.user.email}
//       </p>
      
//       <ExpenseChart expenses={expenses} />

      
//         <AddExpenseForm token={token} />
//         <SendWhatsappButton token={token} />
//         <DownloadPdfButton token={token} />


      
//       <TopExpenseList expenses={expenses} token={token} />

//       {/* <ExpenseList expenses={expenses} token={token} /> */}

//       <SummaryCards totalSpent={analytics.totalSpent} />
//     </div>
//   );
// }

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

/* ---------- COMPONENTS ---------- */
import SummaryCards from "./components/SummaryCards";
import FeeList from "./components/FeeList";
import AddFeeForm from "./components/AddFeeForm";
// import FeeChart from "./components/FeeChart";
// import TopFeeList from "./components/TopFeeList";
import SendWhatsappButton from "./components/SendWhatsappButton";
import DownloadPdfButton from "./components/DownloadPdfButton";

/* ------------------ API HELPERS ------------------ */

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

async function getAnalytics(token: string) {
  const now = new Date();
  const month = now.getMonth(); // 0–11
  const year = now.getFullYear();

  const res = await fetch(
    `${process.env.NEXTAUTH_URL}/api/fees/analytics?month=${month}&year=${year}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch analytics");
  }

  return res.json();
}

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



/* ------------------ DASHBOARD ------------------ */

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const token = (session as any).appToken;

  // const [analytics, fees] = await Promise.all([
  //   getAnalytics(token),
  //   getFees(token),
  // ]);

  const [analytics, fees, students] = await Promise.all([
  getAnalytics(token),
  getFees(token),
  getStudents(token),
]);


  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Fees Dashboard
        </h1>
      </div>

      <p className="text-sm opacity-70">
        Logged in as {session.user.email}
      </p>

      {/* Chart */}
      {/* <FeeChart fees={fees} /> */}

      {/* Actions */}
      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <AddFeeForm token={token} students={students} />
        <SendWhatsappButton token={token} />
        <DownloadPdfButton token={token} />
      </div>


      {/* Top Fees */}
      {/* <TopFeeList fees={fees} /> */}

      {/* Summary */}
      {/* <SummaryCards
        totalCollected={analytics.totalCollected}
      /> */}

      {/* Fee List (optional, if you want full list here) */}
      {/* <FeeList fees={fees} token={token} /> */}
    </div>
  );
}
