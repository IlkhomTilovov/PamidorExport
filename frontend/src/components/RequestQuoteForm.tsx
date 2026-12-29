"use client";

import { useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, ChevronLeft, Loader2 } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { COUNTRIES } from "@/lib/countries";
import type { InquiryPayload } from "@/types";

interface ProductOption {
  id: string;
  name: string;
}

interface RequestQuoteFormProps {
  productId?: string;
  lockedProductName?: string;
  products?: ProductOption[];
}

interface Values {
  fullName: string;
  companyName: string;
  country: string;
  email: string;
  phone: string;
  productId: string;
  quantity: string;
  destinationCity: string;
  packagingPreference: string;
  deliveryDate: string;
  additionalRequirements: string;
}

const EMPTY_VALUES: Values = {
  fullName: "",
  companyName: "",
  country: "",
  email: "",
  phone: "",
  productId: "",
  quantity: "",
  destinationCity: "",
  packagingPreference: "",
  deliveryDate: "",
  additionalRequirements: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RequestQuoteForm({ productId, lockedProductName, products }: RequestQuoteFormProps) {
  const t = useTranslations("quoteForm");
  const [step, setStep] = useState<1 | 2>(1);
  const [values, setValues] = useState<Values>({ ...EMPTY_VALUES, productId: productId ?? "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const liveRegionRef = useRef<HTMLDivElement>(null);

  function setField<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validateStep1(): boolean {
    const nextErrors: Partial<Record<keyof Values, string>> = {};

    if (!values.fullName.trim()) nextErrors.fullName = t("errors.required");
    if (!values.companyName.trim()) nextErrors.companyName = t("errors.required");
    if (!values.country.trim()) nextErrors.country = t("errors.required");
    if (!values.email.trim()) {
      nextErrors.email = t("errors.required");
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = t("errors.email");
    }
    if (!values.phone.trim()) nextErrors.phone = t("errors.required");

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleNext() {
    if (validateStep1()) {
      setStep(2);
      liveRegionRef.current?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");

    const payload: InquiryPayload = {
      full_name: values.fullName.trim(),
      company_name: values.companyName.trim(),
      country: values.country.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    };

    if (values.productId) payload.product_id = values.productId;
    if (values.quantity.trim()) payload.required_quantity = values.quantity.trim();
    if (values.destinationCity.trim()) payload.destination_city = values.destinationCity.trim();
    if (values.packagingPreference.trim()) payload.packaging_preference = values.packagingPreference.trim();
    if (values.deliveryDate.trim()) payload.preferred_delivery_date = values.deliveryDate.trim();
    if (values.additionalRequirements.trim())
      payload.additional_requirements = values.additionalRequirements.trim();

    try {
      await submitInquiry(payload);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-xl bg-primary/10 p-8 text-center">
        <CheckCircle2 aria-hidden="true" className="h-12 w-12 animate-check-pop text-primary" />
        <p className="font-medium text-primary-dark">{t("success")}</p>
      </div>
    );
  }

  return (
    <div>
      <ol className="mb-8 flex items-center gap-3" aria-label={t("stepLabel", { current: step, total: 2 })}>
        {[1, 2].map((n) => (
          <li key={n} className="flex flex-1 items-center gap-3">
            <span
              aria-current={step === n ? "step" : undefined}
              className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                step >= n ? "bg-primary text-white" : "bg-surface text-ink-secondary"
              }`}
            >
              {n}
            </span>
            <span className={`text-sm font-medium ${step === n ? "text-ink" : "text-ink-secondary"}`}>
              {n === 1 ? t("step1Title") : t("step2Title")}
            </span>
            {n === 1 && <span aria-hidden="true" className="h-0.5 flex-1 bg-border" />}
          </li>
        ))}
      </ol>

      <div ref={liveRegionRef} tabIndex={-1} className="outline-none">
        <form onSubmit={handleSubmit} noValidate>
          {step === 1 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                name="fullName"
                label={t("fullName")}
                autoComplete="name"
                required
                value={values.fullName}
                error={errors.fullName}
                onChange={(v) => setField("fullName", v)}
              />
              <Field
                name="companyName"
                label={t("companyName")}
                autoComplete="organization"
                required
                value={values.companyName}
                error={errors.companyName}
                onChange={(v) => setField("companyName", v)}
              />
              <SelectField
                name="country"
                label={t("country")}
                autoComplete="country-name"
                required
                value={values.country}
                error={errors.country}
                placeholder={t("countryPlaceholder")}
                options={COUNTRIES}
                onChange={(v) => setField("country", v)}
              />
              <Field
                name="email"
                label={t("email")}
                type="email"
                autoComplete="email"
                required
                value={values.email}
                error={errors.email}
                onChange={(v) => setField("email", v)}
              />
              <Field
                name="phone"
                label={t("phone")}
                type="tel"
                autoComplete="tel"
                required
                value={values.phone}
                error={errors.phone}
                onChange={(v) => setField("phone", v)}
              />

              <div className="sm:col-span-2">
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex min-h-touch w-full items-center justify-center rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white hover:bg-primary-dark sm:w-auto"
                >
                  {t("next")}
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-5 sm:grid-cols-2">
              {lockedProductName ? (
                <div className="sm:col-span-2">
                  <span className="mb-1.5 block text-sm font-medium text-ink">{t("product")}</span>
                  <p className="flex min-h-touch items-center rounded-xl border border-border bg-surface px-4 text-sm text-ink">
                    {lockedProductName}
                  </p>
                </div>
              ) : products && products.length > 0 ? (
                <div className="sm:col-span-2">
                  <SelectField
                    name="productId"
                    label={t("product")}
                    value={values.productId}
                    placeholder={t("productPlaceholder")}
                    options={products.map((p) => p.name)}
                    optionValues={products.map((p) => p.id)}
                    onChange={(v) => setField("productId", v)}
                  />
                </div>
              ) : null}

              <Field
                name="quantity"
                label={t("quantity")}
                placeholder={t("quantityPlaceholder")}
                value={values.quantity}
                onChange={(v) => setField("quantity", v)}
              />
              <Field
                name="destinationCity"
                label={t("destinationCity")}
                placeholder={t("destinationCityPlaceholder")}
                value={values.destinationCity}
                onChange={(v) => setField("destinationCity", v)}
              />
              <Field
                name="packagingPreference"
                label={t("packagingPreference")}
                value={values.packagingPreference}
                onChange={(v) => setField("packagingPreference", v)}
              />
              <Field
                name="deliveryDate"
                label={t("deliveryDate")}
                type="date"
                value={values.deliveryDate}
                onChange={(v) => setField("deliveryDate", v)}
              />

              <div className="sm:col-span-2">
                <label htmlFor="additionalRequirements" className="mb-1.5 block text-sm font-medium text-ink">
                  {t("additionalRequirements")}
                </label>
                <textarea
                  id="additionalRequirements"
                  name="additionalRequirements"
                  rows={4}
                  placeholder={t("additionalRequirementsPlaceholder")}
                  value={values.additionalRequirements}
                  onChange={(e) => setField("additionalRequirements", e.target.value)}
                  className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              {status === "error" && (
                <p role="alert" className="sm:col-span-2 text-sm text-tomato">
                  {t("error")}
                </p>
              )}

              <div className="flex items-center gap-3 sm:col-span-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex min-h-touch items-center justify-center gap-1 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-ink hover:border-primary hover:text-primary"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  {t("back")}
                </button>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex min-h-touch flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60 sm:flex-none"
                >
                  {status === "submitting" && (
                    <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                  )}
                  {status === "submitting" ? t("submitting") : t("submit")}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  autoComplete,
  required = false,
  placeholder,
  value,
  error,
  onChange,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && (
          <span aria-hidden="true" className="text-tomato">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`flex min-h-touch w-full rounded-xl border px-4 py-3 text-sm focus:outline-none ${
          error ? "border-tomato" : "border-border focus:border-primary"
        }`}
      />
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1 text-xs text-tomato">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  name,
  label,
  autoComplete,
  required = false,
  placeholder,
  value,
  error,
  options,
  optionValues,
  onChange,
}: {
  name: string;
  label: string;
  autoComplete?: string;
  required?: boolean;
  placeholder: string;
  value: string;
  error?: string;
  options: string[];
  optionValues?: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && (
          <span aria-hidden="true" className="text-tomato">
            {" "}
            *
          </span>
        )}
      </label>
      <select
        id={name}
        name={name}
        autoComplete={autoComplete}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`flex min-h-touch w-full rounded-xl border bg-white px-4 py-3 text-sm focus:outline-none ${
          error ? "border-tomato" : "border-border focus:border-primary"
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((option, index) => (
          <option key={option} value={optionValues ? optionValues[index] : option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1 text-xs text-tomato">
          {error}
        </p>
      )}
    </div>
  );
}
