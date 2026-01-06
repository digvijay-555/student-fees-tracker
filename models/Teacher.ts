import mongoose, { Schema, models } from "mongoose";

const TeacherSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      minlength: 6,
    },

    whatsapp: {
      type: String,
      unique: true,
      sparse: true,
    },

    provider: {
      type: String,
      enum: ["google", "credentials"],
      default: "credentials",
    },

    cid: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

export const Teacher =
  models.Teacher || mongoose.model("Teacher", TeacherSchema);
