import { expect, test } from "vitest";
import { STUDIO_CONTACT, WEBSITE_PACKAGES } from "../data/studioContent";
import { DEFAULT_LANGUAGE } from "../i18n/translations";
import {
  BUDGET_OPTIONS,
  buildMailtoUrl,
  buildPackageWhatsAppUrl,
  getBudgetOptionLabel,
} from "../utils/contactValidation";

for (const [id, name, portugueseName] of [
  ["simple", "Simple", "Simples"],
  ["essential", "Essential", "Essencial"],
  ["premium", "Premium", "Premium"],
] as const) {
  test(`${name} uses a personalized quote without displaying a fixed price`, () => {
    const plan = WEBSITE_PACKAGES.find((item) => item.id === id);
    expect(plan).toBeDefined();
    expect(plan).not.toHaveProperty("price");
    expect(plan).not.toHaveProperty("originalPrice");
    expect(plan).not.toHaveProperty("paymentUrl");
    expect(plan?.budgetValue).toBe(name);
    expect(BUDGET_OPTIONS).toContain(name);
    expect(getBudgetOptionLabel(name, "pt")).toBe(portugueseName);

    for (const lang of ["en", "pt"] as const) {
      const email = decodeURIComponent(
        buildMailtoUrl(
          {
            fullName: "Ana Silva",
            email: "ana@example.com",
            companyName: "Ana Studio",
            websiteType: "Landing page",
            budget: name,
            description: "We need a website with images and contact details.",
          },
          lang,
        ),
      );
      expect(email).toContain(lang === "pt" ? portugueseName : name);
      expect(email).not.toMatch(/\$\d/);

      const whatsapp = decodeURIComponent(
        buildPackageWhatsAppUrl(lang === "pt" ? portugueseName : name, lang),
      );
      expect(whatsapp).toContain(lang === "pt" ? "solicitar um orçamento" : "request a quote");
      expect(whatsapp).not.toMatch(/\$\d/);
    }
  });
}

test("custom scope has no fixed minimum price", () => {
  expect(BUDGET_OPTIONS).toContain("Custom scope");
  expect(BUDGET_OPTIONS.some((option) => /\$\d/.test(option))).toBe(false);
});

test("direct quote channels show the studio WhatsApp number and email", () => {
  expect(STUDIO_CONTACT.phoneDisplay).toBe("(91) 98191-8172");
  expect(STUDIO_CONTACT.whatsappUrl).toBe("https://wa.me/5591981918172");
  expect(STUDIO_CONTACT.email).toBe("monolithwebdesign0@gmail.com");
});

test("Brazilian Portuguese is the initial site language", () => {
  expect(DEFAULT_LANGUAGE).toBe("pt");
});
