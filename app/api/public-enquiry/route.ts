import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 12_000) {
      return NextResponse.json({ success: false, error: "Your enquiry is too large. Please shorten the message." }, { status: 413 });
    }

    const origin = request.headers.get("origin");
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    if (origin && host) {
      try {
        if (new URL(origin).host !== host.split(",")[0].trim()) {
          return NextResponse.json({ success: false, error: "This request could not be verified." }, { status: 403 });
        }
      } catch {
        return NextResponse.json({ success: false, error: "This request could not be verified." }, { status: 403 });
      }
    }

    const body = await request.json();
    if (clean(body.website, 200)) {
      return NextResponse.json({ success: true }, { status: 200, headers: { "Cache-Control": "no-store" } });
    }

    const customerName = clean(body.customer_name, 120);
    const rawPhone = clean(body.phone, 24).replace(/[\\s()-]/g, "");
    const phone = rawPhone.startsWith("+91") ? rawPhone.slice(3)
      : rawPhone.startsWith("91") && rawPhone.length === 12 ? rawPhone.slice(2)
      : rawPhone;
    const email = clean(body.email, 254).toLowerCase();
    const locality = clean(body.preferred_locality, 120);
    const propertyType = clean(body.property_type, 60) || "Other";
    const message = clean(body.message, 1000);
    const bedroomsRaw = clean(body.bedrooms, 2);
    const budgetRaw = clean(body.budget_inr, 16);
    const bedrooms = bedroomsRaw ? Number(bedroomsRaw) : 0;
    const budget = budgetRaw ? Number(budgetRaw) : 0;
    const consent = body.consent_to_contact === true;

    if (!customerName) {
      return NextResponse.json({ success: false, error: "Please enter your name." }, { status: 400 });
    }
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      return NextResponse.json({ success: false, error: "Enter a valid 10-digit Indian mobile number." }, { status: 400 });
    }
    if (email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "Enter a valid email address." }, { status: 400 });
    }
    if (budgetRaw && (!Number.isFinite(budget) || budget < 0 || budget > 10_000_000_000)) {
      return NextResponse.json({ success: false, error: "Enter a valid budget amount." }, { status: 400 });
    }
    if (bedroomsRaw && (!Number.isInteger(bedrooms) || bedrooms < 1 || bedrooms > 5)) {
      return NextResponse.json({ success: false, error: "Choose a valid bedroom count." }, { status: 400 });
    }

    const webhookUrl = process.env.N8N_LEAD_WEBHOOK_URL;
    const proxySecret = process.env.N8N_PROXY_SECRET;
    if (!webhookUrl || !proxySecret) {
      return NextResponse.json({ success: false, error: "The enquiry service is not configured yet. Please try again later." }, { status: 503 });
    }

    let parsedWebhookUrl: URL;
    try {
      parsedWebhookUrl = new URL(webhookUrl);
    } catch {
      return NextResponse.json({ success: false, error: "The enquiry service is temporarily unavailable." }, { status: 503 });
    }
    if (parsedWebhookUrl.protocol !== "https:") {
      return NextResponse.json({ success: false, error: "The enquiry service must use a secure HTTPS endpoint." }, { status: 503 });
    }

    const upstream = await fetch(parsedWebhookUrl.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "x-mn-signal-secret": proxySecret,
      },
      body: JSON.stringify({
        customer_name: customerName,
        phone,
        email,
        budget_inr: budget,
        preferred_locality: locality,
        property_type: propertyType,
        bedrooms,
        message,
        source: "website",
        consent_to_contact: consent,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });

    if (!upstream.ok) {
      console.error("MN Signal: n8n webhook returned status", upstream.status);
      return NextResponse.json({ success: false, error: "We couldn't send your enquiry right now. Please try again shortly." }, { status: 502 });
    }

    return NextResponse.json({ success: true }, { status: 200, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("MN Signal: public enquiry submission failed", error);
    return NextResponse.json({ success: false, error: "We couldn't submit your enquiry. Please try again shortly." }, { status: 502 });
  }
}
