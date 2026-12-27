"use client";

import React, { useRef, useState } from "react";
import { Input, Label, Textarea } from "@/components/ui/field";
import { contactLimits, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "failed";
const FIELDS = ["name", "email", "message"] as const;

/** Sends straight to Ranjan's inbox; replies go back to the visitor's address. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [problem, setProblem] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const showErrors = (next: ContactErrors) => {
    setErrors(next);
    const first = FIELDS.find((field) => next[field]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const input: ContactInput = { name: read("name"), email: read("email"), message: read("message") };

    const found = validateContact(input);
    showErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    setProblem("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website: read("website") }),
      });
      if (response.ok) {
        setStatus("sent");
        return;
      }
      const result = await response.json().catch(() => ({}));
      setProblem(result.error ?? "Your message was not sent.");
      setStatus("failed");
      if (result.fields) showErrors(result.fields);
    } catch {
      setProblem("Your message was not sent. Check your connection.");
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="border-t border-ink pt-6">
        <p className="text-2xl font-semibold tracking-tight">Message sent.</p>
        <p className="mt-2 text-soft">It is in my inbox. I will reply to the address you gave.</p>
        <button type="button" onClick={() => setStatus("idle")} className="link mt-6">
          Send another
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const describe = (field: keyof ContactInput) => ({
    id: `contact-${field}`,
    name: field,
    "aria-invalid": Boolean(errors[field]) || undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    onChange: () => errors[field] && setErrors((current) => ({ ...current, [field]: undefined })),
  });
  const error = (field: keyof ContactInput) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className="text-sm text-alert">
        {errors[field]}
      </p>
    );

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      noValidate
      aria-label="Contact form"
      className="relative flex flex-col gap-8"
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="contact-name">Name</Label>
          <Input {...describe("name")} autoComplete="name" maxLength={contactLimits.name} />
          {error("name")}
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="contact-email">Email</Label>
          <Input {...describe("email")} type="email" autoComplete="email" maxLength={contactLimits.email} />
          {error("email")}
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea {...describe("message")} rows={5} maxLength={contactLimits.message} />
        {error("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          aria-disabled={sending}
          className="h-12 bg-ink px-7 font-medium text-paper transition-colors hover:bg-pencil aria-disabled:opacity-60"
        >
          {sending ? "Sending" : "Send message"}
        </button>
        <p role="alert" className="min-w-0 flex-1 text-sm text-alert">
          {status === "failed" && (
            <>
              {problem}{" "}
              <a href={`mailto:${site.email}`} className="font-medium underline underline-offset-4">
                Email me instead
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
