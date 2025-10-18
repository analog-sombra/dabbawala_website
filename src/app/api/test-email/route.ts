import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST() {
  try {
    // Create nodemailer transporter with better Gmail configuration
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Verify connection configuration
    await transporter.verify();

    // Send test email
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself for testing
      subject: "Test Email from Dabbawala Website",
      html: `
        <h3>Email Configuration Test</h3>
        <p>This is a test email to verify the email configuration is working.</p>
        <p>Sent at: <b>${new Date().toLocaleString()}</b></p>
        <p>From: ${process.env.EMAIL_USER}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Test email sent successfully",
      messageId: info.messageId,
      from: process.env.EMAIL_USER,
    });
  } catch (error) {

    return NextResponse.json(
      {
        success: false,
        message: "Email test failed",
        error: error instanceof Error ? error.message : "Unknown error",
        details:
          error instanceof Error
            ? {
                code: (error as unknown as { code?: string }).code,
                command: (error as unknown as { command?: string }).command,
                response: (error as unknown as { response?: string }).response,
              }
            : null,
      },
      { status: 500 }
    );
  }
}
