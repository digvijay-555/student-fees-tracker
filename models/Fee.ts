import mongoose, { Schema, models } from "mongoose";

const FeeSchema = new Schema(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
      index: true,
    },

    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
      index: true,
    },

    feeType: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    paymentMode: {
      type: String,
      enum: ["cash", "upi", "bank"],
      default: "cash",
    },

    status: {
      type: String,
      enum: ["paid", "partial", "unpaid"],
      default: "paid",
    },

    paymentDate: {
      type: Date,
      required: true,
    },

    note: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export const Fee = models.Fee || mongoose.model("Fee", FeeSchema);
