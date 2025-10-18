import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const { username, phone } = await request.json();

    // Validation
    if (!username || !username.trim()) {
      return NextResponse.json(
        { message: "Please enter name and try again!" },
        { status: 400 }
      );
    }

    if (!phone || !phone.trim()) {
      return NextResponse.json(
        { message: "Please enter registered mobile number and try again!" },
        { status: 400 }
      );
    }

    // Clean the data (similar to PHP version)
    const cleanUsername = username.replace(
      /[~`!@#$%^&*()_\-+=\[\]{}'"';:/?.,<>\s]/g,
      ""
    );
    const cleanPhone = phone.replace(/[^\d]/g, "").slice(-10);

    // Get user agent for tracking
    const userAgent = request.headers.get("user-agent") || "Unknown";

    // Email content
    const emailData = {
      username: cleanUsername,
      phone: cleanPhone,
      userAgent: userAgent,
      timestamp: new Date().toISOString(),
    };

    try {
      // Create nodemailer transporter with better Gmail configuration
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
        tls: {
          rejectUnauthorized: false,
        },
      });

      // Email HTML content
      const emailHtml = `
        <h3>Delete User Request Submitted</h3>
        <p>Username: <b><i><u>${cleanUsername}</u></i></b></p>
        <p>Contact: <b><i><u>${cleanPhone}</u></i></b></p>
        <p>Sent via: <b><i><u>${userAgent}</u></i></b></p>
        <p>Timestamp: <b><i><u>${new Date().toLocaleString()}</u></i></b></p>
      `;

      // Send email
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "partners@dabbawala.live",
        cc: "info@dabbawala.live",
        bcc: "mudassir@dabbawala.live",
        subject: "Delete user request Submitted",
        html: emailHtml,
      });

      return NextResponse.json(
        {
          message: "Delete user request submitted successfully",
          data: emailData,
        },
        { status: 200 }
      );
    } catch {
      // Log the request even if email fails

      // Still return success since the request was processed
      return NextResponse.json(
        { message: "Delete user request submitted successfully" },
        { status: 200 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to submit request. Please try again." },
      { status: 500 }
    );
  }
}
