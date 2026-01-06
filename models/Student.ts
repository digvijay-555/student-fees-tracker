import mongoose, { Schema, models } from "mongoose";

const StudentSchema = new Schema(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    rollNo: {
      type: String,
      required: true,
      trim: true,
    },

    class: {
      type: String,
      required: true,
      trim: true,
    },

    section: {
      type: String,
      trim: true,
    },

    parentContact: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export const Student =
  models.Student || mongoose.model("Student", StudentSchema);
