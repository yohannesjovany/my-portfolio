import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    // Configure Nodemailer Transporter with Gmail SMTP details
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // Your Gmail address
        pass: process.env.EMAIL_PASS, // Your Gmail App Password
      },
    });

    // Email content configuration
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER, // Address that receives the contact form inquiries
      subject: `Portfolio Contact: ${subject || "No Subject"}`,
      text: `You have received a new contact submission from your portfolio website:

Name: ${name}
Email: ${email}
Subject: ${subject || "N/A"}

Message:
${message}`,
      replyTo: email, // Direct reply to sender
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: "Email sent successfully!" });
  } catch (error: any) {
    console.error("Nodemailer routing error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}
