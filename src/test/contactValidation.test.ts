import { test } from "vitest";
import assert from "node:assert/strict";
import {
  buildMailtoUrl,
  buildPackageWhatsAppUrl,
  formatContactPlainText,
  hasValidationErrors,
  OFFICIAL_EMAIL,
  validateContactForm,
} from "../utils/contactValidation";

test("validateContactForm rejects empty required fields", () => {
  const errors = validateContactForm({
    fullName: "",
    email: "",
    companyName: "",
    websiteType: "",
    budget: "",
    description: "",
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.companyName);
  assert.ok(errors.websiteType);
  assert.ok(errors.description);
  assert.equal(errors.budget, undefined);
});

test("validateContactForm rejects malformed email and short description", () => {
  const errors = validateContactForm({
    fullName: "Alex Mercer",
    email: "not-an-email",
    companyName: "Mercer Architecture",
    websiteType: "Institutional website",
    budget: "Essential",
    description: "Too short",
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.email);
  assert.ok(errors.description);
  assert.equal(errors.fullName, undefined);
});

test("validateContactForm accepts complete valid submission without optional budget", () => {
  const errors = validateContactForm({
    fullName: "Elena Vance",
    email: "elena@vancestudio.com",
    companyName: "Vance Studio",
    websiteType: "Portfolio",
    budget: "",
    description: "We need an editorial portfolio website with crisp typography and fast loading.",
  });

  assert.equal(hasValidationErrors(errors), false);
});

test("buildMailtoUrl formats recipient, subject, and encoded body accurately", () => {
  const values = {
    fullName: "Marcus Chen",
    email: "marcus@chenbuild.com",
    companyName: "Chen Build Co.",
    websiteType: "Business website",
    budget: "Premium",
    description: "Full redesign of our institutional presence with SEO and blog support.",
  };

  const url = buildMailtoUrl(values);
  assert.ok(url.startsWith(`mailto:${OFFICIAL_EMAIL}?subject=`));
  assert.ok(url.includes(encodeURIComponent("Chen Build Co.")));
  assert.ok(url.includes(encodeURIComponent("Premium")));

  const plain = formatContactPlainText(values);
  assert.ok(plain.includes("Marcus Chen"));
  assert.ok(plain.includes("Business website"));
});

test("buildPackageWhatsAppUrl pre-fills a quote request and package name in WhatsApp link", () => {
  const url = buildPackageWhatsAppUrl("Essential");
  assert.ok(url.startsWith("https://wa.me/5591981918172?text="));
  assert.ok(url.includes(encodeURIComponent("Essential")));
  assert.ok(url.includes(encodeURIComponent("request a quote")));
  assert.ok(!decodeURIComponent(url).includes("$"));
});
