import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Student } from "@/models/Student";
import { getTeacherFromRequest } from "@/lib/auth";

/* =========================
   CREATE STUDENT (POST)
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
      name,
      rollNo,
      class: className,
      section,
      parentContact,
    } = await req.json();

    if (!name || !rollNo || !className) {
      return NextResponse.json(
        { message: "Name, roll number and class are required" },
        { status: 400 }
      );
    }

    await connectDB();

    // 🔐 Prevent duplicate roll numbers per teacher
    const existing = await Student.findOne({
      teacherId: teacher.userId,
      rollNo,
    });

    if (existing) {
      return NextResponse.json(
        { message: "Student with this roll number already exists" },
        { status: 400 }
      );
    }

    const student = await Student.create({
      teacherId: teacher.userId,
      name,
      rollNo,
      class: className,
      section,
      parentContact,
    });

    return NextResponse.json(student, { status: 201 });
  } catch (error) {
    console.error("Create student error:", error);
    return NextResponse.json(
      { message: "Failed to create student" },
      { status: 500 }
    );
  }
}

/* =========================
   GET STUDENTS (GET)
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

    const students = await Student.find({
      teacherId: teacher.userId,
    }).sort({ createdAt: -1 });

    return NextResponse.json(students);
  } catch (error) {
    console.error("Fetch students error:", error);
    return NextResponse.json(
      { message: "Failed to fetch students" },
      { status: 500 }
    );
  }
}

/* =========================
   DELETE STUDENT (DELETE)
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
        { message: "Missing student id" },
        { status: 400 }
      );
    }

    await connectDB();

    const student = await Student.findOneAndDelete({
      _id: id,
      teacherId: teacher.userId, // 🔐 ownership check
    });

    if (!student) {
      return NextResponse.json(
        { message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error("Delete student error:", error);
    return NextResponse.json(
      { message: "Failed to delete student" },
      { status: 500 }
    );
  }
}
