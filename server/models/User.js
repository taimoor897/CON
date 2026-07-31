import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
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
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    company: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["Admin", "Manager", "Engineer"],
      default: "Manager",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);