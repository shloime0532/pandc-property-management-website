import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email().max(200),
  phone: z.string().max(30).optional(),
  propertyType: z.string().max(50).optional(),
  message: z.string().max(2000).optional(),
});

const ALLOWED_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "https://pandcpm.com";
const RATE_LIMIT_MAP = new Map<string, number>();

export async function POST(req: NextRequest) {
  // Origin check
  const origin = req.headers.get("origin");
  if (origin && !origin.includes("localhost") && origin !== ALLOWED_ORIGIN) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Simple rate limit: 3 submissions per IP per hour
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = `${ip}-${Math.floor(Date.now() / 3600000)}`;
  const count = (RATE_LIMIT_MAP.get(key) || 0) + 1;
  if (count > 3) {
    return NextResponse.json({ error: "Too many submissions. Please call us directly." }, { status: 429 });
  }
  RATE_LIMIT_MAP.set(key, count);

  // Parse body
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Validate
  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "Invalid input", details: result.error.flatten() }, { status: 422 });
  }

  const { name, email, phone, propertyType, message } = result.data;

  // Save to Supabase
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { error: dbError } = await supabase.from("contact_submissions").insert({
    name,
    email,
    phone: phone || null,
    property_type: propertyType || null,
    message: message || null,
    submitted_at: new Date().toISOString(),
  });

  if (dbError) {
    console.error("Supabase insert error:", dbError);
    return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
  }

  // Send notification email via Resend
  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY!);
    await resend.emails.send({
      from: "P&C Website <onboarding@resend.dev>",
      to: "pandcpropertymanagement@gmail.com",
      subject: `New Consultation Request — ${name}`,
      text: `New contact form submission from pandcpm.com\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nProperty Type: ${propertyType || "Not specified"}\n\nMessage:\n${message || "No message"}\n\nSubmitted: ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })}`,
    });
  } catch (emailError) {
    // Don't fail the request if email fails — data is saved
    console.error("Resend email error:", emailError);
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
