import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

interface SaveLeadPayload {
  email: string;
  firstName?: string;
  origin?: string;
  departDate?: string;
  returnDate?: string;
  vibe?: string;
  headline?: string;
  resortName?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SaveLeadPayload>;
    const email = (body.email || "").trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const leadRecord = {
      email,
      firstName: body.firstName?.trim() || "",
      origin: body.origin || "JFK",
      departDate: body.departDate || "",
      returnDate: body.returnDate || "",
      vibe: body.vibe || "",
      headline: body.headline || "Saint Lucia Trip Plan",
      resortName: body.resortName || "",
      savedAt: new Date().toISOString(),
    };

    // 1. Optional external webhook (ConvertKit, Zapier, Make, n8n, Beehiiv)
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadRecord),
      }).catch((err) => console.warn("Webhook notification failed:", err));
    }

    // 2. Optional Resend transactional email
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "Saint Lucia Planner <onboarding@resend.dev>";
    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: `Your Saint Lucia Trip Plan: ${leadRecord.headline}`,
          html: `
            <div style="font-family: Georgia, serif; background: #F7F5EE; padding: 32px; color: #13251F;">
              <h1 style="color: #133B30; margin-bottom: 8px;">Your Saint Lucia Itinerary is Saved</h1>
              <p style="font-family: sans-serif; color: #4D645B;">${leadRecord.headline}</p>
              <div style="background: #FFFFFF; padding: 20px; border-radius: 12px; margin: 20px 0; font-family: sans-serif;">
                <p><strong>Departure:</strong> ${leadRecord.origin} → UVF</p>
                <p><strong>Dates:</strong> ${leadRecord.departDate} to ${leadRecord.returnDate}</p>
                <p><strong>Matched Stay:</strong> ${leadRecord.resortName}</p>
              </div>
              <p style="font-family: sans-serif; font-size: 13px; color: #4D645B;">
                Keep this handy when comparing flights into Hewanorra (UVF) and booking your Piton excursions.
              </p>
            </div>
          `,
        }),
      }).catch((err) => console.warn("Resend email failed:", err));
    }

    // 3. Local dev backup log (ignored safely in read-only serverless environments)
    try {
      const dataDir = path.join(process.cwd(), ".data");
      await fs.mkdir(dataDir, { recursive: true });
      const leadsFile = path.join(dataDir, "leads.json");
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(leadsFile, "utf-8");
        existing = JSON.parse(raw);
      } catch {
        existing = [];
      }
      existing.push(leadRecord);
      await fs.writeFile(leadsFile, JSON.stringify(existing, null, 2), "utf-8");
    } catch {
      // Ignore filesystem errors on serverless hosts like Vercel
    }

    return NextResponse.json({
      ok: true,
      message: "Your Saint Lucia itinerary has been saved! Check your inbox shortly.",
    });
  } catch (error) {
    console.error("Error saving itinerary:", error);
    return NextResponse.json(
      { error: "Could not save your itinerary right now." },
      { status: 500 }
    );
  }
}
