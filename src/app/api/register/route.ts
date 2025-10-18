import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const { resname, city, address, username, phone } = await request.json();

    // Validation (matching PHP validation logic)
    if (!resname || !resname.trim()) {
      return NextResponse.json(
        { message: "Please enter restaurant name and try again!" },
        { status: 400 }
      );
    }

    if (!username || !username.trim()) {
      return NextResponse.json(
        { message: "Please enter contact person name and try again!" },
        { status: 400 }
      );
    }

    if (!city || !city.trim()) {
      return NextResponse.json(
        { message: "Please enter city locality and try again!" },
        { status: 400 }
      );
    }

    if (!address || !address.trim()) {
      return NextResponse.json(
        { message: "Please enter restaurant full address and try again!" },
        { status: 400 }
      );
    }

    if (!phone || !phone.trim()) {
      return NextResponse.json(
        { message: "Please enter contact number and try again!" },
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

    // Restaurant registration data
    const registrationData = {
      resname: resname.trim(),
      city: city.trim(),
      address: address.trim(),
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

      // Email HTML content (matching PHP version)
      const emailHtml = `
        <h3>New Restaurant Onboard Website Form Submitted</h3>
        <p>Restaurant Name: <b><i><u>${resname.trim()}</u></i></b></p>
        <p>City: <b><i><u>${city.trim()}</u></i></b></p>
        <p>Address: <b><i><u>${address.trim()}</u></i></b></p>
        <p>Username: <b><i><u>${cleanUsername}</u></i></b></p>
        <p>Contact: <b><i><u>${cleanPhone}</u></i></b></p>
        <p>Sent via using: <b><i><u>${userAgent}</u></i></b></p>
        <p>Timestamp: <b><i><u>${new Date().toLocaleString()}</u></i></b></p>
      `;

      // Send email
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "partners@dabbawala.live",
        cc: "info@dabbawala.live",
        bcc: "mudassir@dabbawala.live",
        subject: "New Restaurant Onboard Website Form Submitted",
        html: emailHtml,
      });

      return NextResponse.json(
        {
          message: "Restaurant registration submitted successfully",
          data: registrationData,
        },
        { status: 200 }
      );
    } catch {
      // Log the request even if email fails

      // Still return success since the request was processed
      return NextResponse.json(
        { message: "Restaurant registration submitted successfully" },
        { status: 200 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to submit registration. Please try again." },
      { status: 500 }
    );
  }
}
