import nodemailer from "nodemailer";

import { NextRequest, NextResponse } from "next/server";

// Create a transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true" ? true : false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const BUDGET_RANGES = [
  "Below ₹50K",
  "₹50K–₹1 Lakh",
  "₹1–3 Lakh",
  "₹3–5 Lakh",
  "Above ₹5 Lakh",
];

export async function POST(request: NextRequest) {
  const {
  name,
  companyName,
  designation,
  phone,
  email,
  budget: rawBudget,
  message
} = await request.json();
  // Only the dropdown values are accepted; anything else is treated as not provided.
  const budget = BUDGET_RANGES.includes(rawBudget) ? rawBudget : "";

  try {
    // Send email
    await transporter.sendMail({
      from: `"ArdentCo" <${process.env.SMTP_FROM}>`,
      to: "aishwarya.anup@ardentco.in", // Where you want to receive emails
      replyTo: email, // Set reply-to as sender's email
      subject: `Ardent Influencer Form Submitted by ${email}`,
      text: `
          Name: ${name}
  Company: ${companyName}
  Designation: ${designation}
          Phone: ${phone}
          Email: ${email}
          Budget: ${budget || "Not provided"}
          Message: ${message}
        `,
      html: `
          <h1>Ardent Influencer Form</h1>
          <p><strong>Name:</strong> ${name}</p>
  <p><strong>Company:</strong> ${companyName}</p>
  <p><strong>Designation:</strong> ${designation}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Budget:</strong> ${budget || "Not provided"}</p>
          <p><strong>Message:</strong> ${message}</p>
        `,
    });

    return NextResponse.json(
      { message: "Email sent successfully" },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { message: "Failed to send email" },
      {
        status: 500,
      }
    );
  }
}
