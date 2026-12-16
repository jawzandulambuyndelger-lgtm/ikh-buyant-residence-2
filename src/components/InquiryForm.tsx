"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { APARTMENTS, PROJECT_CONFIG } from "@/data/project";
import { useLanguage } from "@/lib/language-context";

interface InquiryFormProps {
  defaultApartmentId?: string;
}

export function InquiryForm({ defaultApartmentId = "" }: InquiryFormProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [apartmentId, setApartmentId] = useState(defaultApartmentId);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const pending = useRef(false);
  const submission = useRef<{ key: string; body: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pending.current) return;
    setError(null);

    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, "");

    if (!trimmedName) {
      setError(t.contact.validationName);
      return;
    }

    if (digitsOnly.length < 8) {
      setError(t.contact.validationPhone);
      return;
    }

    pending.current = true;
    setStatus("submitting");
    try {
      const body = JSON.stringify({ name: trimmedName, phone: phone.trim(), apartmentType: apartmentId || null, message: message.trim() });
      if (submission.current?.body !== body) submission.current = { body, key: crypto.randomUUID() };
      const response = await fetch(PROJECT_CONFIG.contact.inquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": submission.current.key },
        body,
      });
      const result = await response.json();
      if (!response.ok || result.saved !== true || typeof result.id !== "string") {
        setError(typeof result.error === "string" ? result.error : t.contact.errorBody);
        setStatus("error");
        return;
      }
      submission.current = null;
      setStatus("success");
      setName("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
    } finally { pending.current = false; }
  };

  return (
    <div className="bg-white border border-[#C8CDD8]/70 p-6 sm:p-8 lg:p-10">
      <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#101D4B] tracking-[0.04em] mb-6">
        {t.contact.formTitle}
      </h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B] mb-2"
          >
            {t.contact.nameLabel} *
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            disabled={status === "submitting"}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contact.namePlaceholder}
            className="w-full border border-[#C8CDD8] px-4 py-3 text-sm text-[#17213B] focus:border-[#101D4B] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="inquiry-phone"
              className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B] mb-2"
            >
              {t.contact.phoneInputLabel} *
            </label>
            <input
              id="inquiry-phone"
              type="tel"
              required
              autoComplete="tel"
              maxLength={32}
              disabled={status === "submitting"}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.contact.phonePlaceholder}
              className="w-full border border-[#C8CDD8] px-4 py-3 text-sm text-[#17213B] focus:border-[#101D4B] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="inquiry-apartment"
              className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B] mb-2"
            >
              {t.contact.apartmentSelectLabel}
            </label>
            <select
              id="inquiry-apartment"
              disabled={status === "submitting"}
              value={apartmentId}
              onChange={(e) => setApartmentId(e.target.value)}
              className="w-full border border-[#C8CDD8] bg-white px-4 py-3 text-sm text-[#17213B] focus:border-[#101D4B] focus:outline-none"
            >
              <option value="">{t.contact.apartmentSelectPlaceholder}</option>
              {APARTMENTS.map((apt) => (
                <option key={apt.id} value={apt.id}>
                  {t.apartments.typePrefix} {apt.code} — {apt.area.toFixed(2)} м² ({apt.rooms}{" "}
                  {t.apartments.roomsUnit})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="inquiry-message"
            className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#101D4B] mb-2"
          >
            {t.contact.messageLabel}
          </label>
          <textarea
            id="inquiry-message"
            rows={4}
            maxLength={2000}
            disabled={status === "submitting"}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.contact.messagePlaceholder}
            className="w-full border border-[#C8CDD8] px-4 py-3 text-sm text-[#17213B] focus:border-[#101D4B] focus:outline-none resize-y"
          />
        </div>

        {error && status !== "error" && (
          <div className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-sm text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {status === "success" && (
          <div className="flex items-start gap-3 border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{t.contact.successTitle}</p>
              <p className="mt-1 text-xs">{t.contact.successBody}</p>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm text-red-900">
            <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{t.contact.errorTitle}</p>
              <p className="mt-1 text-xs">{error || t.contact.errorBody}</p>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#101D4B] px-8 py-4 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#08142F] disabled:opacity-60 cursor-pointer"
        >
          <Send className="h-4 w-4 text-[#B99A5B]" />
          <span>
            {status === "submitting" ? t.contact.submitting : t.contact.submitCta}
          </span>
        </button>
      </form>
    </div>
  );
}
