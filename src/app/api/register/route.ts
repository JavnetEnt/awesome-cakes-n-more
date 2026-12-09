import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, experienceLevel, pricingTier } = body;

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: "Full name and phone number are required." },
        { status: 400 }
      );
    }

    const ownerEmail = process.env.OWNER_EMAIL;
    if (!ownerEmail) {
      return NextResponse.json(
        { error: "Owner email not configured." },
        { status: 500 }
      );
    }

    await resend.emails.send({
      from: 'Awesome Cakes "N" More <onboarding@resend.dev>',
      to: [ownerEmail],
      subject: `New 10-Week Training Registration: ${fullName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #f2d3e2; border-radius: 12px; overflow: hidden;">
          <div style="background-color: #5b1d48; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">New Baking Academy Registration</h2>
            <p style="margin: 4px 0 0; font-size: 13px; color: #f9eaf1;">10-Weeks Onsite Baking & Cake Decorating Training (Jan 11 – Mar 20, 2027)</p>
          </div>
          <div style="padding: 24px; background-color: #ffffff; color: #24101e;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 150px;">Student Name:</td>
                <td style="padding: 8px 0;">${fullName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Phone / WhatsApp:</td>
                <td style="padding: 8px 0;"><a href="https://wa.me/234${phone.replace(/^0/, "")}" style="color: #5b1d48; font-weight: bold;">${phone}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Experience Level:</td>
                <td style="padding: 8px 0;">${experienceLevel}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Selected Fee Tier:</td>
                <td style="padding: 8px 0;">${pricingTier}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Submitted At:</td>
                <td style="padding: 8px 0;">${new Date().toLocaleString("en-NG", { timeZone: "Africa/Lagos" })}</td>
              </tr>
            </table>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Registration email error:", error);
    return NextResponse.json(
      { error: "Failed to send notification email." },
      { status: 500 }
    );
  }
}