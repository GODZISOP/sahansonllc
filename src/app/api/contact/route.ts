import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  inquiryType?: string;
  budget?: string;
  targetCategory?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const fullName = (body.fullName ?? "").trim();
    const companyName = (body.companyName ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const inquiryType = (body.inquiryType ?? "Wholesale Account Application").trim();
    const budget = (body.budget ?? "$3,500 – $10,000").trim();
    const targetCategory = (body.targetCategory ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: "Please provide your full name, business email, and inquiry details." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    const referenceId = `SHAH-${Date.now().toString(36).toUpperCase()}`;

    // Log structured inquiry on server for auditability; SMTP transport can be wired via env vars
    console.info("[Shah & Son Contact Inquiry]", {
      referenceId,
      fullName,
      companyName,
      email,
      phone,
      inquiryType,
      budget,
      targetCategory,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Wholesale inquiry received. Our US sourcing desk will respond within 24 business hours.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
