import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Fee } from "@/models/Fee";
import { Student } from "@/models/Student";
import { getTeacherFromWhatsapp } from "@/lib/auth";

/**
 * Twilio sends form-data (not JSON)
 */
export async function POST(req: NextRequest) {
  const formData = await req.formData();

  const body = formData.get("Body")?.toString().trim() || "";
  const from = formData.get("From")?.toString();
  // example: whatsapp:+919876543210

  if (!from || !body) {
    return twilioReply("❌ Invalid WhatsApp request.");
  }

  await connectDB();

  // 🔐 Auth teacher via WhatsApp number
  const teacher = await getTeacherFromWhatsapp(from);

  if (!teacher) {
    return twilioReply(
      "❌ Your WhatsApp number is not linked to any teacher account."
    );
  }

  /* =======================
     LIST FEES COMMAND
  ======================= */
  if (isListCommand(body)) {
    const fees = await Fee.find({
      teacherId: teacher.userId,
    })
      .populate("studentId", "name rollNo")
      .sort({ paymentDate: -1 })
      .limit(10);

    if (fees.length === 0) {
      return twilioReply("📭 No fee records found.");
    }

    let message = "📊 Recent fee records:\n\n";

    fees.forEach((f, i) => {
      const date = new Date(f.paymentDate).toLocaleDateString();
      const student = f.studentId as any;

      message += `${i + 1}. ₹${f.amount} • ${f.feeType}\n`;
      if (student) {
        message += `   👨‍🎓 ${student.name} (${student.rollNo})\n`;
      }
      if (f.note) {
        message += `   📝 ${f.note}\n`;
      }
      message += `   📅 ${date}\n\n`;
    });

    return twilioReply(message);
  }

  /* =======================
     ADD FEE COMMAND
     Format:
     fee 500 tuition Rahul
  ======================= */
  const parsed = parseFee(body);

  if (!parsed) {
    return twilioReply(
      "❌ Invalid format.\n\n" +
        "Add fee:\n" +
        "fee 500 tuition Rahul\n\n" +
        "View fees:\n" +
        "list"
    );
  }

  // 🔍 Find student by name (teacher scoped)
  const student = await Student.findOne({
    teacherId: teacher.userId,
    name: new RegExp(`^${parsed.studentName}$`, "i"),
  });

  if (!student) {
    return twilioReply(
      `❌ Student "${parsed.studentName}" not found.`
    );
  }

  await Fee.create({
    teacherId: teacher.userId,
    studentId: student._id,
    amount: parsed.amount,
    feeType: parsed.feeType,
    note: parsed.note,
    paymentDate: new Date(),
    status: "paid",
    paymentMode: "cash",
  });

  return twilioReply(
    `✅ Fee added!\n₹${parsed.amount} • ${parsed.feeType}\n👨‍🎓 ${student.name}`
  );
}

/* =======================
   HELPERS
======================= */

function isListCommand(message: string) {
  const text = message.toLowerCase();
  return (
    text === "list" ||
    text === "fees" ||
    text === "list fees"
  );
}

function parseFee(message: string) {
  // supports: fee 500 tuition Rahul optional note
  const regex = /^fee\s+(\d+)\s+(\w+)\s+(\w+)(?:\s+(.+))?/i;
  const match = message.match(regex);

  if (!match) return null;

  return {
    amount: Number(match[1]),
    feeType: match[2],
    studentName: match[3],
    note: match[4] || "",
  };
}

/**
 * Twilio expects XML (TwiML)
 */
function twilioReply(message: string) {
  return new NextResponse(
    `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>${message}</Message>
</Response>`,
    {
      headers: {
        "Content-Type": "text/xml",
      },
    }
  );
}
