import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

// ✏️ Change this to YOUR email address — this is where you'll receive messages
const YOUR_EMAIL = process.env.YOUR_EMAIL ?? "yourname@email.com";

// ✏️ This is the "From" address shown in your inbox.
//    On the free Resend plan you MUST use: onboarding@resend.dev
//    After verifying a domain you can use your own (e.g. contact@yourdomain.com)
const FROM_ADDRESS = "Portfolio Contact <onboarding@resend.dev>";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    // Send notification email TO YOU
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: YOUR_EMAIL,
      replyTo: email,           // ← hitting Reply in Gmail replies to the sender
      subject: subject
        ? `[Portfolio] ${subject}`
        : `[Portfolio] New message from ${name}`,
      html: `
        <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#0d0d14;color:#f8f8ff;border-radius:16px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#8b5cf6,#06b6d4);padding:32px 40px;">
            <h1 style="margin:0;font-size:24px;font-weight:700;">New Contact Form Message</h1>
            <p style="margin:8px 0 0;opacity:0.85;font-size:14px;">Someone reached out via your portfolio</p>
          </div>
          <div style="padding:36px 40px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:13px;width:100px;">Name</td>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-weight:600;">${name}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:13px;">Email</td>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
                  <a href="mailto:${email}" style="color:#8b5cf6;">${email}</a>
                </td>
              </tr>
              ${subject ? `
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:13px;">Subject</td>
                <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);">${subject}</td>
              </tr>` : ""}
              <tr>
                <td style="padding:16px 0;color:#94a3b8;font-size:13px;vertical-align:top;">Message</td>
                <td style="padding:16px 0;line-height:1.7;white-space:pre-wrap;">${message}</td>
              </tr>
            </table>
            <a href="mailto:${email}?subject=Re: ${encodeURIComponent(subject || `Message from ${name}`)}"
               style="display:inline-block;margin-top:24px;padding:14px 28px;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;border-radius:50px;text-decoration:none;font-weight:600;font-size:15px;">
              Reply to ${name} →
            </a>
          </div>
          <div style="padding:20px 40px;border-top:1px solid rgba(255,255,255,0.06);color:#475569;font-size:12px;">
            Sent from your portfolio contact form
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
