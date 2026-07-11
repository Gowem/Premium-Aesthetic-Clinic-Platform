import { NextRequest, NextResponse } from "next/server";

interface LeadData {
  name: string;
  phone: string;
  email: string;
  preferredTime: string;
  skinConcern: string;
}

function validateLead(data: LeadData): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.name?.trim()) errors.push("Name is required");
  if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Valid email is required");
  }
  if (!data.phone?.trim() || !/^[+\d\s\-()]{7,}$/.test(data.phone)) {
    errors.push("Valid phone number is required");
  }
  if (!data.preferredTime?.trim()) errors.push("Preferred time is required");
  if (!data.skinConcern?.trim()) errors.push("Skin concern is required");

  return { valid: errors.length === 0, errors };
}

export async function POST(req: NextRequest) {
  try {
    const body: LeadData = await req.json();

    // Step 1: Validate incoming data
    const validation = validateLead(body);
    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          stage: "validation",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const leadPayload = {
      ...body,
      source: "Meta Landing Page",
      submittedAt: new Date().toISOString(),
      status: "new",
      tags: ["Meta Lead", "Skin Confidence Consultation"],
    };

    // Simulate automation workflow (n8n equivalent steps)
    console.log("=== NEW LEAD RECEIVED ===");
    console.log("Lead Data:", JSON.stringify(leadPayload, null, 2));

    // Step 2: Would save to Airtable/Google Sheets
    console.log("[1/5] ✓ Lead saved to Google Sheets");

    // Step 3: Would create contact in HubSpot CRM
    console.log("[2/5] ✓ Contact created in HubSpot CRM");
    console.log('[3/5] ✓ Tagged as "Meta Lead"');

    // Step 4: Would send Slack notification
    console.log(
      `[4/5] ✓ Slack notification sent: New consultation request from ${body.name} — Concern: ${body.skinConcern}`
    );

    // Step 5: Would trigger confirmation email + SMS
    console.log(`[5/5] ✓ Confirmation email sent to ${body.email}`);
    console.log(`[5/5] ✓ SMS reminder queued for ${body.phone}`);
    console.log("=== AUTOMATION COMPLETE ===");

    return NextResponse.json(
      {
        success: true,
        message: "Consultation request received successfully",
        lead: {
          name: body.name,
          email: body.email,
          reference: `VEYA-${Date.now()}`,
        },
        automationSteps: [
          "Lead validated",
          "Saved to Google Sheets",
          "Contact created in HubSpot",
          'Tagged as "Meta Lead"',
          "Slack notification sent",
          "Confirmation email sent",
          "SMS reminder queued",
        ],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[AUTOMATION ERROR]", error);

    // Error handling path — would notify admin and save to backup
    console.log("[ERROR] ✗ Automation failed — notifying admin and saving to backup");

    return NextResponse.json(
      {
        success: false,
        stage: "automation",
        message: "An internal error occurred. Our team has been notified.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ status: "Veya Lead API v1.0 - POST only" });
}
