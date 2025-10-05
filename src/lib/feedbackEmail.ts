import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE, // e.g., "gmail"
  auth: {
    user: process.env.EMAIL_USERNAME,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendFeedback = async (email: string, feedbackType: string, message: string) => {
  try {
    const mailOptions = {
      from: email,
      to: process.env.EMAIL_FEEDBACK_RECIPIENT, // joblensai email id
      subject: "New Feedback Submission",
      html: `
        <h2>New Feedback Submission</h2>
        <p>Email: ${email}</p>
        <p>feedbackType: ${feedbackType}</p>
        <p>Message:</p>
        <p>${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
};