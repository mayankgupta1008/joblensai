import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE, // e.g., "gmail"
  auth: {
    user: process.env.EMAIL_USERNAME,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendContact = async (
  name: string,
  email: string,
  subject: string,
  message: string
) => {
  try {
    const mailOptions = {
      from: email,
      to: process.env.EMAIL_FEEDBACK_RECIPIENT, // joblensai email id
      subject: "New Person Contacted",
      html: `
        <h2>New Person Contacted</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Subject: ${subject}</p>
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
