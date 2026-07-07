import { NextRequest, NextResponse } from "next/server";

interface AssessmentPayload {
  locale: "he" | "en";
  fullName: string;
  age: string;
  phone: string;
  email: string;
  city: string;
  profession: string;
  referral: string;
  concerns: string[];
  mainConcern: string;
  medicalConditions: string[];
  notes: string;
}

/**
 * Formats the submission into the structured sections required by the brief:
 * Personal details / Skin concerns / Medical background / Notes.
 */
function formatSubmission(data: AssessmentPayload) {
  return `
NEW SKIN ASSESSMENT SUBMISSION
===============================

PERSONAL DETAILS
Full name: ${data.fullName}
Age: ${data.age}
Phone: ${data.phone}
Email: ${data.email}
City: ${data.city}
Profession: ${data.profession}
Referral source: ${data.referral}

SKIN CONCERNS
${data.concerns.length ? data.concerns.join(", ") : "None selected"}
Main concern (in their words): ${data.mainConcern || "-"}

MEDICAL BACKGROUND
${data.medicalConditions.length ? data.medicalConditions.join(", ") : "None selected"}

NOTES
${data.notes || "-"}
`.trim();
}

export async function POST(request: NextRequest) {
  try {
    const data = (await request.json()) as AssessmentPayload;

    if (!data.fullName || !data.phone || !data.email) {
      return NextResponse.json({ error: "missing_required_fields" }, { status: 400 });
    }

    const formatted = formatSubmission(data);

    // -------------------------------------------------------------------
    // IMPORTANT — READ BEFORE DEPLOYING TO PRODUCTION
    //
    // The brief requires the clinic to receive a structured email for every
    // submission. Actually delivering email from a server always requires
    // *some* external service — there is no way to send email purely from
    // Next.js code with zero outside dependency. Per the project's own
    // rule ("if an external service is required, stop and describe why,
    // free alternatives, and await approval"), this has intentionally been
    // left unwired. Right now the submission is only logged to the server
    // console so the form works end-to-end without silently adding a
    // vendor. Two free, non-lock-in options to choose from:
    //
    // OPTION A — Your own email account via SMTP (fully free, no SaaS):
    //   npm install nodemailer
    //   Use Gmail/Outlook/etc. with an app-specific password, and send
    //   the `formatted` string above as the email body. You keep full
    //   ownership of the mailbox; nothing routes through a third party.
    //
    // OPTION B — A transactional email API's free tier (e.g. Resend,
    //   Brevo): faster to set up, more reliable deliverability, but does
    //   route through an external provider and its free tier has sending
    //   limits.
    //
    // Tell me which option you'd like and I will wire it in.
    // -------------------------------------------------------------------
    console.log(formatted);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }
}
