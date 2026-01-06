// import { NextRequest, NextResponse } from "next/server";
// import mongoose from "mongoose";
// import { connectDB } from "@/lib/db";
// import { Expense } from "@/models/Expense";
// import { getTeacherFromRequest } from "@/lib/auth";

// export async function GET(req: NextRequest) {
//   try {
//     await connectDB();

//     const user = getTeacherFromRequest(req);
//     if (!user) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const { searchParams } = new URL(req.url);
//     const month = Number(searchParams.get("month"));
//     const year = Number(searchParams.get("year"));

//     if (!month || !year) {
//       return NextResponse.json(
//         { error: "Month and year are required" },
//         { status: 400 }
//       );
//     }

//     // Month range
//     const startDate = new Date(year, month, 1);
//     const endDate = new Date(year, month, 31);

//     const analytics = await Expense.aggregate([
//       {
//         $match: {
//           userId: new mongoose.Types.ObjectId(user.userId),
//           date: { $gte: startDate, $lt: endDate },
//         },
//       },
//       {
//         $group: {
//           _id: "$category",
//           totalAmount: { $sum: "$amount" },
//         },
//       },
//       {
//         $sort: { totalAmount: -1 },
//       },
//     ]);

//     const totalSpent = analytics.reduce(
//       (sum, item) => sum + item.totalAmount,
//       0
//     );

//     return NextResponse.json(
//       {
//         month,
//         year,
//         totalSpent,
//         breakdown: analytics,
//       },
//       { status: 200 }
//     );
//   } catch (err) {
//     return NextResponse.json(
//       { error: "Failed to fetch analytics" },
//       { status: 500 }
//     );
//   }
// }


import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Fee } from "@/models/Fee";
import { getTeacherFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const teacher = getTeacherFromRequest(req);
    if (!teacher) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const month = Number(searchParams.get("month")); // 0–11
    const year = Number(searchParams.get("year"));

    if (month < 0 || month > 11 || !year) {
      return NextResponse.json(
        { error: "Valid month (0-11) and year are required" },
        { status: 400 }
      );
    }

    // 📅 Month range
    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 1);

    const analytics = await Fee.aggregate([
      {
        $match: {
          teacherId: new mongoose.Types.ObjectId(teacher.userId),
          paymentDate: {
            $gte: startDate,
            $lt: endDate,
          },
          status: "paid",
        },
      },
      {
        $group: {
          _id: "$feeType",
          totalAmount: { $sum: "$amount" },
        },
      },
      {
        $sort: { totalAmount: -1 },
      },
    ]);

    const totalCollected = analytics.reduce(
      (sum, item) => sum + item.totalAmount,
      0
    );

    return NextResponse.json(
      {
        month,
        year,
        totalCollected,
        breakdown: analytics,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Fee analytics error:", err);
    return NextResponse.json(
      { error: "Failed to fetch fee analytics" },
      { status: 500 }
    );
  }
}
