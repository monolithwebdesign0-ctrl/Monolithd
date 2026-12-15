import { createFileRoute } from "@tanstack/react-router";
import {
  buildMailtoUrl,
  formatContactPlainText,
  hasValidationErrors,
  OFFICIAL_EMAIL,
  validateContactForm,
  type ContactFormValues,
  type Language,
} from "@/utils/contactValidation";

const str = (v: unknown) => (typeof v === "string" ? v.slice(0, 5000) : "");

function parseLang(raw: unknown): Language {
  if (raw === "pt-pt") return "pt-pt";
  if (raw === "pt") return "pt";
  return "en";
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: Record<string, unknown> = {};
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          return Response.json({ ok: false, errors: {} }, { status: 400 });
        }
        const payload: ContactFormValues = {
          fullName: str(body["fullName"]),
          email: str(body["email"]),
          phone: str(body["phone"]),
          companyName: str(body["companyName"]),
          websiteType: str(body["websiteType"]),
          hasWebsite: str(body["hasWebsite"]),
          countryRegion: str(body["countryRegion"]),
          budget: str(body["budget"]),
          description: str(body["description"]),
        };
        const lang = parseLang(body["lang"]);
        const errors = validateContactForm(payload, lang);
        if (hasValidationErrors(errors)) {
          return Response.json({ ok: false, errors }, { status: 400 });
        }
        const mailtoUrl = buildMailtoUrl(payload, lang);
        const resendApiKey = process.env["RESEND_API_KEY"];
        if (resendApiKey) {
          try {
            const res = await fetch("https://api.resend.com/emails", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${resendApiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                from:
                  process.env["CONTACT_FROM_EMAIL"] || "Monolith Design <onboarding@resend.dev>",
                to: [OFFICIAL_EMAIL],
                reply_to: payload.email.trim(),
                subject: `[Monolith Design] Quote Request — ${payload.companyName.trim()}`,
                text: formatContactPlainText(payload, lang),
              }),
            });
            if (res.ok)
              return Response.json({ ok: true, mode: "delivered", recipient: OFFICIAL_EMAIL });
          } catch (err) {
            console.error("Email provider error, falling back to mailto:", err);
          }
        }
        return Response.json({ ok: true, mode: "mailto", recipient: OFFICIAL_EMAIL, mailtoUrl });
      },
    },
  },
});
