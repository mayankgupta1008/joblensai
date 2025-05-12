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
    name: {
      type: String,
      required: true,
    },
    resumeLink: {
      type: String,
    },
    resumeText: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.models?.users || mongoose.model("users", userSchema);

export default User;
