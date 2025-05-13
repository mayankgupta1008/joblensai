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
    resumeLink: {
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
  },
  {
    timestamps: true,
  }
);

const User = mongoose.models?.users || mongoose.model("users", userSchema);

export default User;
