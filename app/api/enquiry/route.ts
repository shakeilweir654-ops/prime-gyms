import { NextResponse } from "next/server";

type EnquiryPayload = {
  formType: "membership" | "contact";
  name: string;
  email: string;
  phone?: string;
  category?: string;
  interest?: string;
  trainingArrangement?: string;
  goals?: string;
  message: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let payload: Partial<EnquiryPayload>;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { formType, name, email, message } = payload;

  if (!formType || !name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "Name, email and message are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
  }

  const summaryLines = [
    `Form: ${formType}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.category ? `Enquiry category: ${payload.category}` : null,
    payload.interest ? `Interest: ${payload.interest}` : null,
    payload.trainingArrangement
      ? `Preferred training arrangement: ${payload.trainingArrangement}`
      : null,
    payload.goals ? `Fitness goals: ${payload.goals}` : null,
    `Message: ${payload.message}`,
  ].filter(Boolean);

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, ENQUIRY_TO_EMAIL } = process.env;

  if (RESEND_API_KEY && RESEND_FROM_EMAIL && ENQUIRY_TO_EMAIL) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: RESEND_FROM_EMAIL,
          to: ENQUIRY_TO_EMAIL,
          reply_to: payload.email,
          subject: `Prime Gyms — new ${formType} enquiry from ${payload.name}`,
          text: summaryLines.join("\n"),
        }),
      });

      if (!res.ok) {
        console.error("Resend API error", await res.text());
        return NextResponse.json(
          { error: "We couldn't send your enquiry. Please try again shortly." },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("Enquiry email delivery failed", err);
      return NextResponse.json(
        { error: "We couldn't send your enquiry. Please try again shortly." },
        { status: 502 }
      );
    }
  } else {
    // Email delivery isn't configured yet — log so the enquiry isn't lost
    // during development, and still return success to the visitor.
    console.info("New Prime Gyms enquiry (email delivery not configured):\n" + summaryLines.join("\n"));
  }

  return NextResponse.json({ ok: true });
}
