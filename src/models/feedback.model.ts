import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
        },

        feedbackType: {
            type: String,
            required: true,
        },

        message: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
)

const feedback = mongoose.models?.feedbacks || mongoose.model("feedbacks", feedbackSchema);

export default feedback;