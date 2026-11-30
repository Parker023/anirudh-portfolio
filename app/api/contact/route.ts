import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
    try {
        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ message: "Email service is not configured" }, { status: 503 });
        }

        const resend = new Resend(apiKey);
        const { name, email, message } = await req.json();

        await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "anirudhshanmukha2399@gmail.com",
            subject: `New Contact from ${name}`,
            html: `
        <h3>New Contact Message</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `
        });

        return NextResponse.json({ message: "Email sent" });
    } catch (error) {
        return NextResponse.json({ message: "Error" }, { status: 500 });
    }
}
