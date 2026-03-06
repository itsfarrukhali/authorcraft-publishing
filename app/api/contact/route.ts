import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, service, stage, genre, budget, message } = body;

        if (!name || !email || !message || !service) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Configure transporter from env vars
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === "true",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const contactEmail = process.env.CONTACT_EMAIL || process.env.SMTP_USER;

        // ─── Email to business ───────────────────────────────────────────────
        const businessMailOptions = {
            from: `"AuthorCraft Website" <${process.env.SMTP_USER}>`,
            to: contactEmail,
            replyTo: email,
            subject: `📬 New Quote Request — ${service} — ${name}`,
            html: `
                <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #0A0F1E; color: #ffffff; padding: 40px; border-radius: 12px;">
                    <div style="border-bottom: 2px solid #C9A84C; padding-bottom: 20px; margin-bottom: 30px;">
                        <h1 style="color: #C9A84C; font-size: 24px; margin: 0;">New Quote Request</h1>
                        <p style="color: #6B7A99; margin: 5px 0 0 0; font-size: 14px;">AuthorCraft Publishing — Website Lead</p>
                    </div>
                    
                    <table style="width: 100%; border-collapse: collapse;">
                        ${[
                            ["Name", name],
                            ["Email", email],
                            ["Phone", phone || "Not provided"],
                            ["Service", service],
                            ["Project Stage", stage || "Not provided"],
                            ["Genre", genre || "Not provided"],
                            ["Budget", budget || "Not provided"],
                        ].map(([label, value]) => `
                            <tr>
                                <td style="padding: 10px 15px 10px 0; color: #C9A84C; font-size: 13px; width: 140px; vertical-align: top; font-weight: bold;">${label}</td>
                                <td style="padding: 10px 0; color: #B0B9C9; font-size: 14px;">${value}</td>
                            </tr>
                        `).join('')}
                    </table>
                    
                    <div style="margin-top: 25px; padding: 20px; background: rgba(255,255,255,0.05); border-radius: 8px; border-left: 3px solid #C9A84C;">
                        <p style="color: #C9A84C; font-size: 13px; margin: 0 0 10px 0; font-weight: bold;">Message:</p>
                        <p style="color: #B0B9C9; font-size: 14px; line-height: 1.7; margin: 0;">${message}</p>
                    </div>
                    
                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(201,168,76,0.2);">
                        <p style="color: #6B7A99; font-size: 12px; margin: 0;">Reply to this lead at: <a href="mailto:${email}" style="color: #C9A84C;">${email}</a></p>
                    </div>
                </div>
            `,
        };

        // ─── Auto-reply to client ────────────────────────────────────────────
        const autoReplyOptions = {
            from: `"AuthorCraft Publishing" <${process.env.SMTP_USER}>`,
            to: email,
            subject: `✅ We received your request, ${name.split(' ')[0]}! — AuthorCraft Publishing`,
            html: `
                <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #0A0F1E; color: #ffffff; padding: 40px; border-radius: 12px;">
                    <div style="text-align: center; padding-bottom: 30px; border-bottom: 1px solid rgba(201,168,76,0.3);">
                        <h1 style="color: #C9A84C; font-size: 28px; margin: 0 0 5px 0;">AuthorCraft Publishing</h1>
                        <p style="color: #6B7A99; font-size: 13px; margin: 0; letter-spacing: 2px; text-transform: uppercase;">Excellence in Publishing</p>
                    </div>
                    
                    <div style="padding: 30px 0;">
                        <h2 style="color: #ffffff; font-size: 22px; margin: 0 0 15px 0;">
                            Thank you, ${name.split(' ')[0]}! 🎉
                        </h2>
                        <p style="color: #B0B9C9; font-size: 15px; line-height: 1.7; margin: 0 0 20px 0;">
                            We've received your request for <strong style="color: #C9A84C;">${service}</strong> and we're excited to learn more about your project.
                        </p>
                        <p style="color: #B0B9C9; font-size: 15px; line-height: 1.7; margin: 0 0 20px 0;">
                            One of our publishing consultants will review your details and reach out within <strong style="color: white;">24 hours</strong> with a personalized quote and next steps.
                        </p>
                        
                        <div style="background: rgba(201,168,76,0.08); border: 1px solid rgba(201,168,76,0.25); border-radius: 10px; padding: 20px; margin: 25px 0;">
                            <p style="color: #C9A84C; font-size: 13px; margin: 0 0 12px 0; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">Your Request Summary</p>
                            <p style="color: #B0B9C9; font-size: 13px; margin: 5px 0;"><strong style="color: white;">Service:</strong> ${service}</p>
                            ${genre ? `<p style="color: #B0B9C9; font-size: 13px; margin: 5px 0;"><strong style="color: white;">Genre:</strong> ${genre}</p>` : ''}
                            ${stage ? `<p style="color: #B0B9C9; font-size: 13px; margin: 5px 0;"><strong style="color: white;">Stage:</strong> ${stage}</p>` : ''}
                        </div>
                        
                        <p style="color: #B0B9C9; font-size: 14px; line-height: 1.7;">
                            While you wait, feel free to explore our 
                            <a href="https://authorcraft.com/portfolio" style="color: #C9A84C;">published portfolio</a> 
                            or read our <a href="https://authorcraft.com/blog" style="color: #C9A84C;">publishing blog</a> 
                            for tips and insights.
                        </p>
                    </div>
                    
                    <div style="padding-top: 25px; border-top: 1px solid rgba(201,168,76,0.2); text-align: center;">
                        <p style="color: #6B7A99; font-size: 12px; margin: 0 0 10px 0;">Questions? Contact us directly:</p>
                        <a href="mailto:hello@authorcraft.com" style="color: #C9A84C; font-size: 13px;">hello@authorcraft.com</a>
                        <span style="color: #6B7A99; margin: 0 10px;">|</span>
                        <a href="tel:+18005551234" style="color: #C9A84C; font-size: 13px;">+1 (800) 555-1234</a>
                        <p style="color: #6B7A99; font-size: 11px; margin: 20px 0 0 0;">© ${new Date().getFullYear()} AuthorCraft Publishing. All rights reserved.</p>
                    </div>
                </div>
            `,
        };

        await transporter.sendMail(businessMailOptions);
        await transporter.sendMail(autoReplyOptions);

        return NextResponse.json({ success: true, message: "Emails sent successfully" });
    } catch (error) {
        console.error("Contact API error:", error);
        return NextResponse.json({ error: "Failed to send email. Please try again." }, { status: 500 });
    }
}
