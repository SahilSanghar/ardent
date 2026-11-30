import nodemailer from "nodemailer";

import { NextRequest, NextResponse } from "next/server";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true" ? true : false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const escapeHtml = (value: unknown) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: NextRequest) {
  const { name, instagram, phone, email, message } = await request.json();

  if (!name || !instagram || !email) {
    return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
  }

  try {
    await transporter.sendMail({
      from: `"ArdentCo" <${process.env.SMTP_FROM}>`,
      to: "aishwarya.anup@ardentco.in",
      replyTo: String(email).replace(/[\r\n]/g, ""),
      subject: `Ardent Influencer Signup (Marketing Agency page) from ${String(email).replace(/[\r\n]/g, "")}`,
      text: `
Name: ${name}
Instagram: ${instagram}
Phone: ${phone}
Email: ${email}
Message: ${message}
`,
      html: `
<h1>Ardent Influencer Signup</h1>
<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Instagram:</strong> ${escapeHtml(instagram)}</p>
<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Message:</strong> ${escapeHtml(message)}</p>
`,
    });

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ message: "Failed to send email" }, { status: 500 });
  }
}
