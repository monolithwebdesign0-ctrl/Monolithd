import { STUDIO_CONTACT } from "../data/studioContent";

export type Language = "en" | "pt" | "pt-pt";

export const OFFICIAL_EMAIL = "monolithwebdesign0@gmail.com";

export const WEBSITE_TYPES = [
  "Landing page",
  "Institutional website",
  "Business website",
  "Restaurant website",
  "Portfolio",
  "E-commerce store",
  "Social media management",
  "Website maintenance",
  "Art & creative design",
  "Custom domain & publishing",
  "Other",
] as const;

export type WebsiteType = (typeof WEBSITE_TYPES)[number];

export const BUDGET_OPTIONS = ["", "Simple", "Essential", "Premium", "Custom scope"] as const;

export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export const HAS_WEBSITE_OPTIONS = ["", "no", "redesign", "maintenance"] as const;

const WEBSITE_TYPE_PT_LABELS: Record<string, string> = {
  "Landing page": "Site profissional (página única)",
  "Institutional website": "Site institucional",
  "Business website": "Site empresarial",
  "Restaurant website": "Site para restaurante / pizzaria",
  Portfolio: "Portfólio",
  "E-commerce store": "Loja virtual",
  "Social media management": "Gestão de redes sociais",
  "Website maintenance": "Manutenção de sites",
  "Art & creative design": "Design de artes e criativos",
  "Custom domain & publishing": "Domínio próprio e publicação",
  Other: "Outro",
};

const WEBSITE_TYPE_PT_PT_LABELS: Record<string, string> = {
  ...WEBSITE_TYPE_PT_LABELS,
  "Social media management": "Gestão de redes sociais",
  "Website maintenance": "Manutenção de sites",
  "Art & creative design": "Design de artes e criativos",
  "Custom domain & publishing": "Domínio próprio e publicação",
};

const BUDGET_PT_LABELS: Record<string, string> = {
  Simple: "Simples",
  Essential: "Essencial",
  Premium: "Premium",
  "Custom scope": "Escopo personalizado",
};

export function isPortuguese(lang: Language): boolean {
  return lang === "pt" || lang === "pt-pt";
}

export function getWebsiteTypeLabel(value: string, lang: Language = "en"): string {
  if (lang === "pt-pt") {
    return WEBSITE_TYPE_PT_PT_LABELS[value] || value;
  }
  if (lang === "pt") {
    return WEBSITE_TYPE_PT_LABELS[value] || value;
  }
  return value;
}

export function getBudgetOptionLabel(value: string, lang: Language = "en"): string {
  if (isPortuguese(lang)) {
    return BUDGET_PT_LABELS[value] || value;
  }
  return value;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone?: string;
  companyName: string;
  websiteType: string;
  hasWebsite?: string;
  countryRegion?: string;
  budget: string;
  description: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
  lang: Language = "en",
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const pt = isPortuguese(lang);

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = pt
      ? lang === "pt-pt"
        ? "Por favor, indica o teu nome completo."
        : "Por favor, informe seu nome completo."
      : "Please enter your full name.";
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = pt
      ? lang === "pt-pt"
        ? "Por favor, indica um endereço de e-mail válido."
        : "Por favor, informe um endereço de e-mail válido."
      : "Please enter a valid email address.";
  }

  if (!values.companyName.trim() || values.companyName.trim().length < 2) {
    errors.companyName = pt
      ? lang === "pt-pt"
        ? "Por favor, indica o nome da tua empresa ou negócio."
        : "Por favor, informe o nome da sua empresa ou negócio."
      : "Please enter your company or business name.";
  }

  if (!values.websiteType.trim()) {
    errors.websiteType = pt
      ? lang === "pt-pt"
        ? "Por favor, seleciona o serviço pretendido."
        : "Por favor, selecione o serviço desejado."
      : "Please select the service you need.";
  }

  if (!values.description.trim() || values.description.trim().length < 15) {
    errors.description = pt
      ? lang === "pt-pt"
        ? "Descreve o teu projeto (pelo menos 15 caracteres)."
        : "Descreva seu projeto (pelo menos 15 caracteres)."
      : "Please describe your project (at least 15 characters).";
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

function getHasWebsiteLabel(value: string | undefined, lang: Language): string | null {
  if (!value) return null;
  if (lang === "en") {
    if (value === "no") return "No, starting from scratch";
    if (value === "redesign") return "Yes, looking for a redesign";
    if (value === "maintenance") return "Yes, looking for maintenance";
  } else if (lang === "pt-pt") {
    if (value === "no") return "Não, ainda não tem site";
    if (value === "redesign") return "Sim, pretende reformular";
    if (value === "maintenance") return "Sim, precisa de manutenção";
  } else {
    if (value === "no") return "Não, ainda não possui site";
    if (value === "redesign") return "Sim, quer reformular";
    if (value === "maintenance") return "Sim, precisa de manutenção";
  }
  return value;
}

export function formatContactPlainText(values: ContactFormValues, lang: Language = "en"): string {
  const pt = isPortuguese(lang);
  const websiteLabel = getWebsiteTypeLabel(values.websiteType.trim(), lang);
  const budgetLabel = values.budget.trim()
    ? getBudgetOptionLabel(values.budget.trim(), lang)
    : pt
      ? "Não informado"
      : "Not specified";
  const hasSiteLabel = getHasWebsiteLabel(values.hasWebsite?.trim(), lang);
  const phoneVal = values.phone?.trim();
  const countryVal = values.countryRegion?.trim();

  const lines = pt
    ? [
        `Pedido de Orçamento — Monolith Design`,
        ``,
        `Nome completo: ${values.fullName.trim()}`,
        `E-mail: ${values.email.trim()}`,
        ...(phoneVal ? [`Telefone / WhatsApp: ${phoneVal}`] : []),
        `Empresa / Negócio: ${values.companyName.trim()}`,
        `Serviço desejado: ${websiteLabel}`,
        ...(hasSiteLabel ? [`Já possui site?: ${hasSiteLabel}`] : []),
        ...(countryVal ? [`País / Região: ${countryVal}`] : []),
        `Escopo: ${budgetLabel}`,
        ``,
        `Descrição e observações:`,
        values.description.trim(),
      ]
    : [
        `Project Quote Request — Monolith Design`,
        ``,
        `Full Name: ${values.fullName.trim()}`,
        `Email: ${values.email.trim()}`,
        ...(phoneVal ? [`Phone / WhatsApp: ${phoneVal}`] : []),
        `Company / Business: ${values.companyName.trim()}`,
        `Service Needed: ${websiteLabel}`,
        ...(hasSiteLabel ? [`Existing website?: ${hasSiteLabel}`] : []),
        ...(countryVal ? [`Country / Region: ${countryVal}`] : []),
        `Scope: ${budgetLabel}`,
        ``,
        `Project Description & Notes:`,
        values.description.trim(),
      ];

  return lines.join("\n");
}

export function buildMailtoUrl(values: ContactFormValues, lang: Language = "en"): string {
  const subject = isPortuguese(lang)
    ? `[Monolith Design] Pedido de Orçamento — ${values.companyName.trim() || values.fullName.trim()}`
    : `[Monolith Design] Quote Request — ${values.companyName.trim() || values.fullName.trim()}`;
  const body = formatContactPlainText(values, lang);
  return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildPackageWhatsAppUrl(packageName: string, lang: Language = "en"): string {
  const message =
    lang === "pt-pt"
      ? `Olá Monolith Design! Gostaria de solicitar um orçamento para o pacote ${packageName} e partilhar detalhes sobre o meu projeto.`
      : lang === "pt"
        ? `Olá Monolith Design! Gostaria de solicitar um orçamento para o pacote ${packageName} e compartilhar detalhes sobre o meu projeto.`
        : `Hello Monolith Design! I would like to request a quote for the ${packageName} website package and share details about my project.`;
  return `${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceTitle: string, lang: Language = "en"): string {
  const message =
    lang === "pt-pt"
      ? `Olá Monolith Design! Gostaria de pedir um orçamento para o serviço: ${serviceTitle}.`
      : lang === "pt"
        ? `Olá Monolith Design! Gostaria de pedir um orçamento para o serviço: ${serviceTitle}.`
        : `Hello Monolith Design! I would like to request a quote for: ${serviceTitle}.`;
  return `${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildWizardWhatsAppUrl(
  values: ContactFormValues,
  selectedFeatures: string[],
  lang: Language = "en",
): string {
  const pt = isPortuguese(lang);
  const service = getWebsiteTypeLabel(values.websiteType || "Business website", lang);
  const featuresLine =
    selectedFeatures.length > 0
      ? `${pt ? "Recursos de interesse" : "Desired features"}: ${selectedFeatures.join(", ")}`
      : "";
  const lines = [
    pt
      ? "Olá Monolith Design! Preenchi meu pedido no site e quero fechar meu orçamento:"
      : "Hello Monolith Design! I filled out my quote brief on the website:",
    `${pt ? "Nome" : "Name"}: ${values.fullName.trim() || "-"}`,
    `${pt ? "Empresa" : "Company"}: ${values.companyName.trim() || "-"}`,
    `E-mail: ${values.email.trim() || "-"}`,
    ...(values.phone?.trim() ? [`WhatsApp: ${values.phone.trim()}`] : []),
    `${pt ? "Serviço" : "Service"}: ${service}`,
    ...(values.countryRegion?.trim()
      ? [`${pt ? "País / Região" : "Country / Region"}: ${values.countryRegion.trim()}`]
      : []),
    ...(featuresLine ? [featuresLine] : []),
    ...(values.description.trim()
      ? [`${pt ? "Descrição" : "Details"}: ${values.description.trim()}`]
      : []),
  ];
  return `${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}
