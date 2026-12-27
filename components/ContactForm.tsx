"use client";

import React, { useRef, useState } from "react";
import { CopyEmail } from "@/components/CopyEmail";
import { button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { contactLimits, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "failed";
const FIELDS = ["name", "email", "message"] as const;

const starters = [
  { label: "A role", text: "Hi Ranjan, we are hiring for " },
  { label: "A project", text: "Hi Ranjan, I would like help building " },
  { label: "A question", text: "Hi Ranjan, quick question about " },
];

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

  /** Put an opening line in the message, unless one is already being written. */
  const start = (text: string) => {
    const message = formRef.current?.querySelector<HTMLTextAreaElement>('[name="message"]');
    if (!message) return;
    if (!message.value.trim() || starters.some((starter) => starter.text.trim() === message.value.trim())) message.value = text;
    message.focus();
    message.setSelectionRange(message.value.length, message.value.length);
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
      <div role="status" className="border border-ink p-6 sm:p-8">
        <svg aria-hidden viewBox="0 0 24 24" className="size-8 text-pencil" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 12.5 9.5 19 21 5.5" pathLength={1} className="tick" />
        </svg>
        <p className="mt-4 text-xl font-medium tracking-tight">Message sent.</p>
        <p className="mt-1 text-soft">I will reply to the address you gave.</p>
        <button type="button" onClick={() => setStatus("idle")} className={button("outline", "mt-6")}>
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

  const cell = "px-4 py-3 transition-colors focus-within:bg-[#fff] has-[input:focus,textarea:focus]:shadow-[inset_0_-2px_0_var(--pencil)] sm:px-5";

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      onKeyDown={(event) => {
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          event.currentTarget.requestSubmit();
        }
      }}
      noValidate
      aria-label="Message Ranjan"
      className="relative border border-ink"
    >
      <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-3 sm:px-5">
        <p className="min-w-0 truncate">
          <span className="text-soft">To</span> {site.email}
        </p>
        <CopyEmail email={site.email} />
      </div>
      <div className="grid border-b border-rule sm:grid-cols-2">
        <div className={`${cell} border-b border-rule sm:border-b-0 sm:border-r`}>
          <Label htmlFor="contact-name">Your name</Label>
          <Input {...describe("name")} autoComplete="name" maxLength={contactLimits.name} />
          {error("name")}
        </div>
        <div className={cell}>
          <Label htmlFor="contact-email">Your email</Label>
          <Input {...describe("email")} type="email" autoComplete="email" maxLength={contactLimits.email} />
          {error("email")}
        </div>
      </div>
      <div className={cell}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <Label htmlFor="contact-message">Message</Label>
          <div className="flex flex-wrap gap-2">
            {starters.map((starter) => (
              <button key={starter.label} type="button" onClick={() => start(starter.text)} className={button("small")}>
                {starter.label}
              </button>
            ))}
          </div>
        </div>
        <Textarea {...describe("message")} maxLength={contactLimits.message} />
        {error("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-rule px-4 py-3 sm:px-5">
        <div className="min-w-0 text-sm">
          <p role="alert" className="text-alert">
            {status === "failed" && (
              <>
                {problem}{" "}
                <a href={`mailto:${site.email}`} className="font-medium underline underline-offset-4">
                  Email me instead
                </a>
              </>
            )}
          </p>
          {status !== "failed" && <p className="hidden text-soft [@media(hover:hover)]:block">⌘ or Ctrl + Enter to send</p>}
        </div>
        <button type="submit" aria-disabled={sending} className={button("solid", "ml-auto")}>
          {sending ? "Sending" : "Send"} <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}
