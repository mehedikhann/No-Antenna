export const runtime = "edge";

const allowedMarkets = new Set(["Bangladesh", "International"]);
const allowedServices = new Set([
  "Custom Software Development",
  "SaaS Product Development",
  "Premium Website Development",
  "Web & Mobile Apps Development",
  "Game Development",
  "Animated Content Development",
  "Staff Augmentation",
  "Not sure yet",
]);

function stringField(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Please submit the form again." }, { status: 415 });
  }
  try {
    const payload = await request.json() as Record<string, unknown>;
    if (payload.website) return Response.json({ ok: true }, { status: 201 });

    const name = stringField(payload.name, 100);
    const email = stringField(payload.email, 160);
    const company = stringField(payload.company, 120);
    const market = stringField(payload.market, 40);
    const service = stringField(payload.service, 80);
    const brief = stringField(payload.brief, 2000);
    const availability = stringField(payload.availability, 180);
    const consent = payload.consent === "yes";

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !allowedMarkets.has(market) || !allowedServices.has(service) || brief.length < 15 || !availability || !consent) {
      return Response.json({ error: "Please complete the required fields with a valid email address." }, { status: 400 });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.INQUIRY_FROM_EMAIL;
    if (resendKey && fromEmail) {
      const text = [
        "New strategic discussion request", "", `Name: ${name}`, `Work email: ${email}`,
        `Company: ${company || "Not provided"}`, `Location: ${market}`, `Service: ${service}`,
        `Preferred time: ${availability}`, "", "Project details:", brief,
      ].join("\n");
      const delivery = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: fromEmail, to: ["antennano@gmail.com"], reply_to: email,
          subject: "New No Antenna strategic discussion request", text,
        }),
        signal: AbortSignal.timeout(10000),
      });
      const result = await delivery.json().catch(() => null) as { id?: string } | null;
      if (!delivery.ok || !result?.id) {
        console.error("Inquiry email delivery failed", delivery.status);
        return Response.json({ error: "The email service could not accept your request. Please send your details by email." }, { status: 502 });
      }
      return Response.json({ ok: true }, { status: 201 });
    }

    const formUrl = "https://www.noantenna.com/";
    const delivery = await fetch("https://formsubmit.co/ajax/antennano@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Origin: "https://www.noantenna.com", Referer: formUrl },
      body: JSON.stringify({
        name,
        email,
        company: company || "Not provided",
        location: market,
        service,
        project_details: brief,
        preferred_date_time_and_time_zone: availability,
        _subject: "New No Antenna strategic discussion request",
        _template: "table",
        _captcha: "false",
        _url: formUrl,
      }),
      signal: AbortSignal.timeout(10000),
    });
    const result = await delivery.json().catch(() => null) as { success?: boolean | string } | null;
    if (!delivery.ok || String(result?.success) !== "true") {
      console.error("Inquiry email delivery failed", delivery.status);
      return Response.json({ error: `The email service could not accept your request (code ${delivery.status}). Please email us directly.` }, { status: 502 });
    }
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Inquiry submission failed", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ error: `The email service could not be reached (${error instanceof Error ? error.name : "unknown error"}). Please email us directly.` }, { status: 502 });
  }
}
