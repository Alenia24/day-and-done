import mongoose from "mongoose";

const userSchema = mongoose.Schema(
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
    profilePicture: {
      type: String,
      default: "",
    },
    timezone: {
      type: String,
      default: "UTC",
    },
    weekStartsOn: {
      type: String,
      enum: ["sunday", "monday"],
      default: "sunday",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User, userSchema");
