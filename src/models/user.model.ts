import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    resumeUrl: {
      type: String,
      required: false,
    },
    resumeFileKey: {
      type: String,
      required: false,
    },
    resumeText: {
      type: String,
      required: false,
    },
    resumeTextLength: {
      type: Number,
      required: false,
    },
    ratelimit: {
      type: Number,
      default: 2,
    },
    ratelimitReset: {
      type: Number,
      default: () => Date.now() + 24 * 60 * 60 * 1000,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.models?.users || mongoose.model("users", userSchema);

export default User;
