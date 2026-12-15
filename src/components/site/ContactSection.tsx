import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Copy, Instagram, Mail, Send } from "lucide-react";
import { STUDIO_CONTACT, WHATSAPP_ICON_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";
import {
  BUDGET_OPTIONS,
  buildMailtoUrl,
  buildWizardWhatsAppUrl,
  formatContactPlainText,
  getBudgetOptionLabel,
  getWebsiteTypeLabel,
  hasValidationErrors,
  validateContactForm,
  WEBSITE_TYPES,
  type ContactFormErrors,
  type ContactFormValues,
  type Language,
} from "@/utils/contactValidation";

interface ContactSectionProps {
  lang: Language;
  copy: LocalizedContent["contact"];
  preselectedWebsiteType?: string;
  preselectedBudget?: string;
  fullNameInputRef?: React.RefObject<HTMLInputElement | null>;
}

interface SubmissionState {
  status: "idle" | "submitting" | "delivered" | "mailto";
  mailtoUrl?: string;
  plainText?: string;
}

const EMPTY_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  websiteType: "",
  hasWebsite: "",
  countryRegion: "",
  budget: "",
  description: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({
  lang,
  copy,
  preselectedWebsiteType = "",
  preselectedBudget = "",
  fullNameInputRef,
}: ContactSectionProps) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [values, setValues] = useState<ContactFormValues>({
    ...EMPTY_VALUES,
    websiteType: preselectedWebsiteType,
    budget: preselectedBudget,
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const valuesRef = useRef(values);
  valuesRef.current = values;

  useEffect(() => {
    if (preselectedWebsiteType || preselectedBudget) {
      setValues((prev) => ({
        ...prev,
        websiteType: preselectedWebsiteType || prev.websiteType,
        budget: preselectedBudget || prev.budget,
      }));
      if (preselectedWebsiteType) {
        setErrors((prev) => {
          const { websiteType: _removed, ...rest } = prev;
          return rest;
        });
      }
    }
  }, [preselectedWebsiteType, preselectedBudget]);

  useEffect(() => {
    const currentValues = valuesRef.current;

    setErrors((prev) => {
      if (!hasValidationErrors(prev)) return prev;
      const fresh = validateContactForm(currentValues, lang);
      const updated: ContactFormErrors = {};
      for (const key of Object.keys(prev) as (keyof ContactFormValues)[]) {
        if (prev[key] && fresh[key]) {
          updated[key] = fresh[key];
        }
      }
      return updated;
    });

    setSubmission((prev) => {
      if (prev.status !== "mailto") return prev;
      return {
        ...prev,
        mailtoUrl: buildMailtoUrl(currentValues, lang),
        plainText: formatContactPlainText(currentValues, lang),
      };
    });
  }, [lang]);

  const updateField = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const { [field]: _removed, ...rest } = prev;
        return rest;
      });
    }
  };

  const getValuesWithFeatures = (): ContactFormValues => values;

  const validateStep = (currentStep: number): boolean => {
    const fullErrors = validateContactForm(values, lang);

    if (currentStep === 0) {
      const stepErrors: ContactFormErrors = {};
      if ((!values.fullName.trim() || values.fullName.trim().length < 2) && fullErrors.fullName) {
        stepErrors.fullName = fullErrors.fullName;
      }
      if ((!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) && fullErrors.email) {
        stepErrors.email = fullErrors.email;
      }
      if (
        (!values.companyName.trim() || values.companyName.trim().length < 2) &&
        fullErrors.companyName
      ) {
        stepErrors.companyName = fullErrors.companyName;
      }
      if (hasValidationErrors(stepErrors)) {
        setErrors((prev) => ({ ...prev, ...stepErrors }));
        return false;
      }
      return true;
    }

    if (currentStep === 1) {
      if (!values.websiteType.trim() && fullErrors.websiteType) {
        const websiteTypeErr = fullErrors.websiteType;
        setErrors((prev) => ({ ...prev, websiteType: websiteTypeErr }));
        return false;
      }
      return true;
    }

    if (currentStep === 2) {
      const descLength = values.description.trim().length;
      if (descLength < 15 && fullErrors.description) {
        const descriptionErr = fullErrors.description;
        setErrors((prev) => ({ ...prev, description: descriptionErr }));
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNextStep = () => {
    if (!validateStep(step)) return;
    setStep((prev) => (prev < 3 ? ((prev + 1) as 0 | 1 | 2 | 3) : prev));
  };

  const handlePrevStep = () => {
    setStep((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2 | 3) : prev));
  };

  const handleStepClick = (targetStep: 0 | 1 | 2 | 3) => {
    if (targetStep <= step) {
      setStep(targetStep);
      return;
    }
    for (let s = 0; s < targetStep; s += 1) {
      if (!validateStep(s)) {
        setStep(s as 0 | 1 | 2 | 3);
        return;
      }
    }
    setStep(targetStep);
  };

  const submitViaEmail = async () => {
    const payloadValues = getValuesWithFeatures();
    const validationErrors = validateContactForm(payloadValues, lang);

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      if (validationErrors.fullName || validationErrors.email || validationErrors.companyName) {
        setStep(0);
      } else if (validationErrors.websiteType) {
        setStep(1);
      } else {
        setStep(2);
      }
      return;
    }

    setSubmission({ status: "submitting" });

    const fallbackMailto = buildMailtoUrl(payloadValues, lang);
    const plainText = formatContactPlainText(payloadValues, lang);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payloadValues, lang }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.errors) {
          setErrors(data.errors);
          setSubmission({ status: "idle" });
          return;
        }
        throw new Error("Request validation failed");
      }

      if (data?.mode === "delivered") {
        setSubmission({
          status: "delivered",
          plainText,
        });
        return;
      }

      setSubmission({
        status: "mailto",
        mailtoUrl: data?.mailtoUrl || fallbackMailto,
        plainText,
      });
    } catch {
      setSubmission({
        status: "mailto",
        mailtoUrl: fallbackMailto,
        plainText,
      });
    }
  };

  const handleCopyBrief = async () => {
    const text = submission.plainText || formatContactPlainText(getValuesWithFeatures(), lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const wizardWhatsAppUrl = buildWizardWhatsAppUrl(values, [], lang);
  const summaryPreview = formatContactPlainText(values, lang);

  const inputClass = (hasError?: string) =>
    `w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F4F5F1] border text-sm text-[#071F18] placeholder:text-[#071F18]/45 transition-colors focus:outline-none focus:bg-white ${
      hasError ? "border-red-700" : "border-[#071F18]/15 focus:border-[#14906F]"
    }`;

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#F4F5F1] text-[#071F18] py-16 md:py-24 paper-grain"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels (WhatsApp first, then Email and Instagram) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6E54] mb-2.5">
              {copy.eyebrow}
            </p>
            <h2 className="font-display font-bold text-gradient-emerald-light-bg text-[clamp(1.95rem,3.8vw,3rem)] leading-[1.08] tracking-[-0.025em] text-balance">
              {copy.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#071F18]/75 leading-[1.7] max-w-md">
              {copy.subtitle}
            </p>

            <div className="mt-7 space-y-4">
              {/* Primary Channel: WhatsApp */}
              <div className="rounded-2xl border border-[#14906F]/35 bg-[#071F18] text-white p-6 shadow-md">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium tracking-[0.12em] text-[#A3AE8E]">
                    {copy.whatsappLabel}
                  </span>
                  <span className="font-semibold text-[#1AA383]">{copy.whatsappTag}</span>
                </div>

                <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white tabular-nums">
                  {STUDIO_CONTACT.phoneDisplay}
                </p>

                <a
                  href={STUDIO_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian-glow mt-4 w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-bold"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white p-1 shrink-0 shadow-xs">
                    <img
                      src={WHATSAPP_ICON_IMAGE}
                      alt=""
                      width={16}
                      height={16}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <span>{copy.messageWhatsApp}</span>
                </a>
              </div>

              {/* Direct Email */}
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="block rounded-2xl border border-[#071F18]/10 bg-white p-5 hover:border-[#14906F]/45 transition-colors"
              >
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#071F18]/55 block">
                  {copy.directEmailLabel}
                </span>
                <span className="mt-1.5 inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#071F18] break-all">
                  <Mail className="w-4 h-4 text-[#0F6E54] shrink-0" aria-hidden="true" />
                  <span>{STUDIO_CONTACT.email}</span>
                </span>
              </a>

              {/* Instagram */}
              <div className="rounded-2xl border border-[#071F18]/10 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#071F18]/55 block">
                    {copy.instagramLabel}
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#071F18]">
                    <Instagram className="w-4 h-4 text-[#0F6E54] shrink-0" aria-hidden="true" />
                    <span>@{STUDIO_CONTACT.instagramHandle}</span>
                  </span>
                </div>

                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[#071F18]/15 bg-[#F4F5F1] hover:bg-[#071F18] hover:text-white text-xs font-semibold text-[#071F18] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.messageInstagram}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4-Step Interactive Quote Wizard */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl border border-[#071F18]/12 bg-white p-6 sm:p-9 lg:p-10 shadow-xs"
          >
            {submission.status === "delivered" ? (
              <div className="py-6" role="status" aria-live="polite">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#0F6E54]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.deliveredBadge}</span>
                </div>
                <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-[#071F18]">
                  {copy.deliveredTitle}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#071F18]/75 leading-relaxed">
                  {copy.deliveredBodyBefore}
                  <strong className="text-[#071F18]">{STUDIO_CONTACT.email}</strong>
                  {copy.deliveredBodyAfter}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={wizardWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-obsidian-glow inline-flex items-center gap-2.5 min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-bold"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white p-1 shrink-0 shadow-xs">
                      <img
                        src={WHATSAPP_ICON_IMAGE}
                        alt=""
                        width={16}
                        height={16}
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <span>{copy.finishOnWhatsApp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmission({ status: "idle" });
                      setValues(EMPTY_VALUES);
                      setStep(0);
                    }}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#071F18] text-white hover:bg-[#0F4A3A] transition-colors cursor-pointer"
                  >
                    {copy.sendAnother}
                  </button>
                </div>
              </div>
            ) : submission.status === "mailto" ? (
              <div className="py-4" role="status" aria-live="polite">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#0F6E54]">
                  {copy.mailtoBadge}
                </p>
                <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#071F18]">
                  {copy.mailtoTitle}
                </h3>
                <p className="mt-3 text-base text-[#071F18]/75 leading-relaxed">
                  {copy.mailtoBodyBefore}
                  <strong className="text-[#071F18]">{STUDIO_CONTACT.email}</strong>.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={submission.mailtoUrl}
                    className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#1AA383] hover:bg-[#23b895] text-[#051712] text-sm font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.openEmailApp}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border border-[#071F18]/20 hover:border-[#071F18] text-[#071F18] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#0F6E54]" aria-hidden="true" />
                        <span>{copy.copiedBrief}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>{copy.copyBrief}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmission({ status: "idle" })}
                    className="min-h-[48px] px-4 py-3 text-sm font-medium text-[#071F18]/70 hover:text-[#071F18] cursor-pointer"
                  >
                    {copy.editForm}
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#071F18]/70">
                  {copy.attachmentNote}
                </p>

                {submission.plainText && (
                  <pre className="mt-6 rounded-xl p-4 bg-[#F4F5F1] border border-[#071F18]/12 text-xs text-[#071F18]/85 whitespace-pre-wrap font-sans leading-relaxed">
                    {submission.plainText}
                  </pre>
                )}
              </div>
            ) : (
              <div>
                {/* Wizard Progress Stepper */}
                <div
                  role="tablist"
                  aria-label={copy.eyebrow}
                  className="grid grid-cols-4 gap-2 pb-6 mb-7 border-b border-[#071F18]/10"
                >
                  {copy.stepLabels.map((label, idx) => {
                    const sIdx = idx as 0 | 1 | 2 | 3;
                    const active = step === sIdx;
                    const done = step > sIdx;

                    return (
                      <button
                        key={label}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleStepClick(sIdx)}
                        className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14906F] rounded-lg"
                      >
                        <div className="flex items-center gap-1.5 mb-2">
                          <span
                            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold transition-colors ${
                              active
                                ? "bg-[#071F18] text-[#1AA383]"
                                : done
                                  ? "bg-[#1AA383] text-[#051712]"
                                  : "bg-[#F4F5F1] text-[#071F18]/50 group-hover:text-[#071F18]"
                            }`}
                          >
                            {done ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : `0${idx + 1}`}
                          </span>
                          <span
                            className={`hidden sm:inline text-xs font-semibold truncate ${
                              active ? "text-[#071F18]" : "text-[#071F18]/55"
                            }`}
                          >
                            {label}
                          </span>
                        </div>
                        <div
                          className={`h-1 w-full rounded-full transition-colors ${
                            active ? "bg-[#071F18]" : done ? "bg-[#1AA383]" : "bg-[#071F18]/10"
                          }`}
                        />
                        <span className="mt-1 sm:hidden block text-[10px] font-semibold truncate text-[#071F18]/75">
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Wizard Panels */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (step < 3) {
                      handleNextStep();
                    } else {
                      void submitViaEmail();
                    }
                  }}
                  noValidate
                >
                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <motion.div
                        key="step-0"
                        initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                        transition={{ duration: reduceMotion ? 0 : 0.22 }}
                        className="space-y-5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label
                              htmlFor="contact-fullName"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                            >
                              {copy.fullNameLabel} <span className="text-[#0F6E54]">*</span>
                            </label>
                            <input
                              ref={fullNameInputRef}
                              id="contact-fullName"
                              name="fullName"
                              type="text"
                              required
                              autoComplete="name"
                              value={values.fullName}
                              onChange={(e) => updateField("fullName", e.target.value)}
                              aria-invalid={Boolean(errors.fullName)}
                              aria-describedby={errors.fullName ? "error-fullName" : undefined}
                              placeholder={copy.fullNamePlaceholder}
                              className={inputClass(errors.fullName)}
                            />
                            {errors.fullName && (
                              <p
                                id="error-fullName"
                                className="mt-1.5 text-xs font-medium text-red-700"
                              >
                                {errors.fullName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                            >
                              {copy.emailLabel} <span className="text-[#0F6E54]">*</span>
                            </label>
                            <input
                              id="contact-email"
                              name="email"
                              type="email"
                              required
                              autoComplete="email"
                              value={values.email}
                              onChange={(e) => updateField("email", e.target.value)}
                              aria-invalid={Boolean(errors.email)}
                              aria-describedby={errors.email ? "error-email" : undefined}
                              placeholder={copy.emailPlaceholder}
                              className={inputClass(errors.email)}
                            />
                            {errors.email && (
                              <p
                                id="error-email"
                                className="mt-1.5 text-xs font-medium text-red-700"
                              >
                                {errors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label
                              htmlFor="contact-phone"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                            >
                              {copy.phoneLabel}{" "}
                              <span className="text-[#071F18]/50 font-normal normal-case">
                                {copy.phoneOptional}
                              </span>
                            </label>
                            <input
                              id="contact-phone"
                              name="phone"
                              type="tel"
                              autoComplete="tel"
                              value={values.phone || ""}
                              onChange={(e) => updateField("phone", e.target.value)}
                              placeholder={copy.phonePlaceholder}
                              className={inputClass()}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-companyName"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                            >
                              {copy.companyLabel} <span className="text-[#0F6E54]">*</span>
                            </label>
                            <input
                              id="contact-companyName"
                              name="companyName"
                              type="text"
                              required
                              autoComplete="organization"
                              value={values.companyName}
                              onChange={(e) => updateField("companyName", e.target.value)}
                              aria-invalid={Boolean(errors.companyName)}
                              aria-describedby={
                                errors.companyName ? "error-companyName" : undefined
                              }
                              placeholder={copy.companyPlaceholder}
                              className={inputClass(errors.companyName)}
                            />
                            {errors.companyName && (
                              <p
                                id="error-companyName"
                                className="mt-1.5 text-xs font-medium text-red-700"
                              >
                                {errors.companyName}
                              </p>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                        transition={{ duration: reduceMotion ? 0 : 0.22 }}
                        className="space-y-5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label
                              htmlFor="contact-websiteType"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                            >
                              {copy.websiteTypeLabel} <span className="text-[#0F6E54]">*</span>
                            </label>
                            <select
                              id="contact-websiteType"
                              name="websiteType"
                              required
                              value={values.websiteType}
                              onChange={(e) => updateField("websiteType", e.target.value)}
                              aria-invalid={Boolean(errors.websiteType)}
                              aria-describedby={
                                errors.websiteType ? "error-websiteType" : undefined
                              }
                              className={inputClass(errors.websiteType)}
                            >
                              <option value="">{copy.websiteTypePlaceholder}</option>
                              {WEBSITE_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {getWebsiteTypeLabel(type, lang)}
                                </option>
                              ))}
                            </select>
                            {errors.websiteType && (
                              <p
                                id="error-websiteType"
                                className="mt-1.5 text-xs font-medium text-red-700"
                              >
                                {errors.websiteType}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-hasWebsite"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                            >
                              {copy.hasWebsiteLabel}
                            </label>
                            <select
                              id="contact-hasWebsite"
                              name="hasWebsite"
                              value={values.hasWebsite || ""}
                              onChange={(e) => updateField("hasWebsite", e.target.value)}
                              className={inputClass()}
                            >
                              <option value="">{copy.hasWebsitePlaceholder}</option>
                              {copy.hasWebsiteOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label
                              htmlFor="contact-countryRegion"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                            >
                              {copy.countryLabel}
                            </label>
                            <input
                              id="contact-countryRegion"
                              name="countryRegion"
                              type="text"
                              autoComplete="country-name"
                              value={values.countryRegion || ""}
                              onChange={(e) => updateField("countryRegion", e.target.value)}
                              placeholder={copy.countryPlaceholder}
                              className={inputClass()}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-budget"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                            >
                              {copy.budgetLabel}{" "}
                              <span className="text-[#071F18]/50 font-normal normal-case">
                                {copy.budgetOptional}
                              </span>
                            </label>
                            <select
                              id="contact-budget"
                              name="budget"
                              value={values.budget}
                              onChange={(e) => updateField("budget", e.target.value)}
                              className={inputClass()}
                            >
                              <option value="">{copy.budgetPlaceholder}</option>
                              {BUDGET_OPTIONS.filter(Boolean).map((option) => (
                                <option key={option} value={option}>
                                  {getBudgetOptionLabel(option, lang)}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                        transition={{ duration: reduceMotion ? 0 : 0.22 }}
                        className="space-y-5"
                      >
                        <div>
                          <label
                            htmlFor="contact-description"
                            className="block text-xs font-semibold uppercase tracking-wider text-[#071F18] mb-2"
                          >
                            {copy.descriptionLabel} <span className="text-[#0F6E54]">*</span>
                          </label>
                          <textarea
                            id="contact-description"
                            name="description"
                            rows={4}
                            required
                            value={values.description}
                            onChange={(e) => updateField("description", e.target.value)}
                            aria-invalid={Boolean(errors.description)}
                            aria-describedby={errors.description ? "error-description" : undefined}
                            placeholder={copy.descriptionPlaceholder}
                            className={`w-full px-4 py-3 rounded-xl bg-[#F4F5F1] border text-sm text-[#071F18] placeholder:text-[#071F18]/45 transition-colors focus:outline-none focus:bg-white resize-y ${
                              errors.description
                                ? "border-red-700"
                                : "border-[#071F18]/15 focus:border-[#14906F]"
                            }`}
                          />
                          {errors.description && (
                            <p
                              id="error-description"
                              className="mt-1.5 text-xs font-medium text-red-700"
                            >
                              {errors.description}
                            </p>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm leading-relaxed text-[#071F18]/65">
                          {copy.attachmentNote}
                        </p>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                        transition={{ duration: reduceMotion ? 0 : 0.22 }}
                        className="space-y-5"
                      >
                        <div>
                          <h3 className="font-display font-bold text-xl sm:text-2xl text-[#071F18] tracking-tight">
                            {copy.readySummaryTitle}
                          </h3>
                          <p className="mt-1.5 text-sm sm:text-base text-[#071F18]/75">
                            {copy.readySummarySubtitle}
                          </p>
                        </div>

                        <pre className="rounded-2xl p-4 sm:p-5 bg-[#F4F5F1] border border-[#071F18]/12 text-xs sm:text-[13px] text-[#071F18]/85 whitespace-pre-wrap font-sans leading-relaxed max-h-[240px] overflow-y-auto">
                          {summaryPreview}
                        </pre>

                        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                          <a
                            href={wizardWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-obsidian-glow inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-xl text-sm font-bold whitespace-nowrap"
                          >
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white p-1 shrink-0 shadow-xs">
                              <img
                                src={WHATSAPP_ICON_IMAGE}
                                alt=""
                                width={16}
                                height={16}
                                className="w-full h-full object-contain"
                              />
                            </span>
                            <span>{copy.finishOnWhatsApp}</span>
                          </a>

                          <button
                            type="button"
                            disabled={submission.status === "submitting"}
                            onClick={() => void submitViaEmail()}
                            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-xl border border-[#071F18]/20 hover:border-[#071F18] text-[#071F18] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Send className="w-4 h-4" aria-hidden="true" />
                            <span>
                              {submission.status === "submitting"
                                ? copy.submitting
                                : copy.sendByEmailOption}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleCopyBrief()}
                            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-4 py-3 rounded-xl text-sm font-medium text-[#071F18]/70 hover:text-[#071F18] cursor-pointer whitespace-nowrap"
                          >
                            {copied ? (
                              <>
                                <Check className="w-4 h-4 text-[#0F6E54]" aria-hidden="true" />
                                <span>{copy.copiedBrief}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" aria-hidden="true" />
                                <span>{copy.copyBrief}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Wizard Navigation Footer */}
                  <div className="mt-7 pt-5 border-t border-[#071F18]/10 flex flex-wrap items-center justify-between gap-3">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#071F18]/15 hover:bg-[#F4F5F1] text-sm font-semibold text-[#071F18] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>{copy.prevStep}</span>
                      </button>
                    ) : (
                      <p className="text-xs text-[#071F18]/55">
                        {copy.requestsGoTo} {STUDIO_CONTACT.email}
                      </p>
                    )}

                    {step < 3 && (
                      <div className="flex items-center gap-3 ml-auto">
                        {step === 2 && (
                          <button
                            type="button"
                            disabled={submission.status === "submitting"}
                            onClick={() => void submitViaEmail()}
                            className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#071F18]/15 hover:border-[#071F18]/40 text-xs sm:text-sm font-semibold text-[#071F18]/80 hover:text-[#071F18] transition-colors cursor-pointer"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {submission.status === "submitting" ? copy.submitting : copy.submit}
                            </span>
                          </button>
                        )}

                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#071F18] hover:bg-[#0F4A3A] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                        >
                          <span>{copy.nextStep}</span>
                          <ArrowRight className="w-4 h-4 text-[#1AA383]" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
