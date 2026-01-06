// import { NextRequest, NextResponse } from "next/server";
// import { connectDB } from "@/lib/db";
// import { Expense } from "@/models/Expense";
// import { getUserFromRequest } from "@/lib/auth";

// export async function POST(req: NextRequest) {
//   try {
//     const user = getUserFromRequest(req);

//     if (!user) {
//       return NextResponse.json(
//         { message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const { amount, category, note, date } = await req.json();

//     if (!amount || !category || !date) {
//       return NextResponse.json(
//         { message: "Amount, category and date are required" },
//         { status: 400 }
//       );
//     }

//     await connectDB();

//     const expense = await Expense.create({
//       userId: user.userId,
//       amount,
//       category,
//       note,
//       date,
//     });

//     return NextResponse.json(expense, { status: 201 });
//   } catch (error) {
//     console.error("Create expense error:", error);
//     return NextResponse.json(
//       { message: "Failed to create expense" },
//       { status: 500 }
//     );
//   }
// }


// export async function GET(req: NextRequest) {
//   try {
//     const user = getUserFromRequest(req);

//     if (!user) {
//       return NextResponse.json(
//         { message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     await connectDB();

//     const expenses = await Expense.find({ userId: user.userId })
//       .sort({ date: -1 });

//     return NextResponse.json(expenses);
//   } catch (error) {
//     console.error("Fetch expenses error:", error);
//     return NextResponse.json(
//       { message: "Failed to fetch expenses" },
//       { status: 500 }
//     );
//   }
// }

// export async function DELETE(req: NextRequest) {
//   try {
//     const user = getUserFromRequest(req);
//     if (!user) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
//     }

//     const { searchParams } = new URL(req.url);
//     const id = searchParams.get("id");

//     if (!id) {
//       return NextResponse.json({ message: "Missing id" }, { status: 400 });
//     }

//     await connectDB();

//     const expense = await Expense.findOneAndDelete({
//       _id: id,
//       userId: user.userId,
//     });

//     if (!expense) {
//       return NextResponse.json({ message: "Expense not found" }, { status: 404 });
//     }

//     return NextResponse.json({ message: "Expense deleted" });
//   } catch (error) {
//     console.error("Delete expense error:", error);
//     return NextResponse.json(
//       { message: "Failed to delete expense" },
//       { status: 500 }
//     );
//   }
// }


// export async function PUT(
//   req: NextRequest) 
//   {
//   try {
//     await connectDB();

//     const token = req.headers.get("authorization")?.split(" ")[1];
//     if (!token) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const user = getUserFromRequest(req);
//     if (!user) {
//       return NextResponse.json({ error: "Invalid token" }, { status: 401 });
//     }

//     const { searchParams } = new URL(req.url);
//     const id = searchParams.get("id");

//     const body = await req.json();
//     const { title, amount, category, date, note } = body;

//     const expense = await Expense.findOneAndUpdate(
//       { _id: id, userId: user.userId }, // 🔐 ownership check
//       { title, amount, category, date, note },
//       { new: true }
//     );

//     if (!expense) {
//       return NextResponse.json(
//         { error: "Expense not found or unauthorized" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({ expense }, { status: 200 });
//   } catch (err) {
//     return NextResponse.json(
//       { error: "Failed to update expense" },
//       { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Fee } from "@/models/Fee";
import { getTeacherFromRequest } from "@/lib/auth";

/* =========================
   CREATE FEE (POST)
========================= */
export async function POST(req: NextRequest) {
  try {
    const teacher = getTeacherFromRequest(req);

    if (!teacher) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const {
      studentId,
      feeType,
      amount,
      paymentDate,
      note,
      status,
      paymentMode,
    } = await req.json();

    if (!studentId || !feeType || !amount || !paymentDate) {
      return NextResponse.json(
        { message: "Student, fee type, amount and date are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const fee = await Fee.create({
      teacherId: teacher.userId,
      studentId,
      feeType,
      amount,
      paymentDate,
      note,
      status: status || "paid",
      paymentMode: paymentMode || "cash",
    });

    return NextResponse.json(fee, { status: 201 });
  } catch (error) {
    console.error("Create fee error:", error);
    return NextResponse.json(
      { message: "Failed to create fee" },
      { status: 500 }
    );
  }
}

/* =========================
   GET FEES (GET)
========================= */
export async function GET(req: NextRequest) {
  try {
    const teacher = getTeacherFromRequest(req);

    if (!teacher) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const { searchParams } = new URL(req.url);
    const studentId = searchParams.get("studentId");

    const query: any = { teacherId: teacher.userId };
    if (studentId) {
      query.studentId = studentId;
    }

    const fees = await Fee.find(query)
      .populate("studentId", "name rollNo")
      .sort({ paymentDate: -1 });

    return NextResponse.json(
      fees.map((f) => ({
        ...f.toObject(),
        student: f.studentId,
      }))
    );
  } catch (error) {
    console.error("Fetch fees error:", error);
    return NextResponse.json(
      { message: "Failed to fetch fees" },
      { status: 500 }
    );
  }
}

/* =========================
   DELETE FEE (DELETE)
========================= */
export async function DELETE(req: NextRequest) {
  try {
    const teacher = getTeacherFromRequest(req);

    if (!teacher) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { message: "Missing id" },
        { status: 400 }
      );
    }

    await connectDB();

    const fee = await Fee.findOneAndDelete({
      _id: id,
      teacherId: teacher.userId,
    });

    if (!fee) {
      return NextResponse.json(
        { message: "Fee not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Fee deleted" });
  } catch (error) {
    console.error("Delete fee error:", error);
    return NextResponse.json(
      { message: "Failed to delete fee" },
      { status: 500 }
    );
  }
}

/* =========================
   UPDATE FEE (PUT)
========================= */
export async function PUT(req: NextRequest) {
  try {
    const teacher = getTeacherFromRequest(req);

    if (!teacher) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Missing id" },
        { status: 400 }
      );
    }

    const {
      feeType,
      amount,
      paymentDate,
      note,
      status,
      paymentMode,
    } = await req.json();

    await connectDB();

    const fee = await Fee.findOneAndUpdate(
      { _id: id, teacherId: teacher.userId }, // 🔐 ownership check
      {
        feeType,
        amount,
        paymentDate,
        note,
        status,
        paymentMode,
      },
      { new: true }
    );

    if (!fee) {
      return NextResponse.json(
        { error: "Fee not found or unauthorized" },
        { status: 404 }
      );
    }

    return NextResponse.json({ fee }, { status: 200 });
  } catch (error) {
    console.error("Update fee error:", error);
    return NextResponse.json(
      { error: "Failed to update fee" },
      { status: 500 }
    );
  }
}
