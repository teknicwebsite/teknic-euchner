import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (v) => (typeof v === "string" ? v.trim() : "");

const escapeHtml = (s) =>
    s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

export async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ ok: false }, { status: 400 });
    }

    // Honeypot: bots fill this hidden field. Pretend success, send nothing.
    if (text(body?.website)) {
        return NextResponse.json({ ok: true });
    }

    const name = text(body?.name);
    const email = text(body?.email);
    const phone = String(body?.phone ?? "").replace(/\D/g, "");
    const message = text(body?.message);

    // Server-side validation (same rules as the browser)
    const errors = {};

    if (!name) errors.name = "Please enter your name.";
    else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
    else if (name.length > 80) errors.name = "Name must be 80 characters or fewer.";

    if (!email) errors.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(email) || email.length > 254)
        errors.email = "Please enter a valid email address.";

    if (!phone) errors.phone = "Please enter your phone number.";
    else if (phone.length !== 10) errors.phone = "Enter a valid 10-digit phone number.";

    if (!message) errors.message = "Please enter your message.";
    else if (message.length < 10) errors.message = "Message must be at least 10 characters.";
    else if (message.length > 1000) errors.message = "Message must be 1000 characters or fewer.";

    if (Object.keys(errors).length > 0) {
        return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from =
        process.env.CONTACT_FROM_EMAIL ||
        "Teknic Euchner Website <onboarding@resend.dev>";

    if (!apiKey || !to) {
        console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is missing.");
        return NextResponse.json({ ok: false }, { status: 500 });
    }

    const subject = `New enquiry from ${name.replace(/[\r\n]+/g, " ")}`;

    const plain =
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: +91 ${phone}\n\n` +
        `Message:\n${message}`;

    const html =
        `<p><strong>Name:</strong> ${escapeHtml(name)}</p>` +
        `<p><strong>Email:</strong> ${escapeHtml(email)}</p>` +
        `<p><strong>Phone:</strong> +91 ${escapeHtml(phone)}</p>` +
        `<p><strong>Message:</strong><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`;

    try {
        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from,
                to: [to],
                reply_to: email,
                subject,
                text: plain,
                html,
            }),
        });

        if (!res.ok) {
            console.error("Contact form: Resend error", res.status, await res.text());
            return NextResponse.json({ ok: false }, { status: 502 });
        }

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Contact form: send failed", err);
        return NextResponse.json({ ok: false }, { status: 502 });
    }
}