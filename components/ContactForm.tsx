"use client";

import React, { useRef, useState } from "react";
import { contactUrl, maxMessage, messageProblem } from "@/lib/contact";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "failed";

/** One box. It sends straight to Ranjan's inbox. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const message = String(data.get("message") ?? "").trim();

    const found = messageProblem(message);
    setProblem(found);
    if (found) {
      setStatus("idle");
      messageRef.current?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(contactUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, website: String(data.get("website") ?? "") }),
      });
      if (response.ok) {
        setStatus("sent");
        return;
      }
      const result = await response.json().catch(() => ({}));
      setProblem(result.error ?? "Your message was not sent.");
    } catch {
      setProblem("Your message was not sent. Check your connection.");
    }
    setStatus("failed");
  };

  const panel =
    "relative flex overflow-hidden rounded-2xl border border-ink/25 text-left transition-[border-color,box-shadow] duration-200";
  const action =
    "group inline-flex h-11 shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-ink px-5 font-medium text-paper transition-[background-color,transform] duration-200 hover:bg-accent active:scale-[0.98]";

  if (status === "sent") {
    return (
      <div role="status" className={`${panel} items-center justify-between gap-4 p-4 sm:p-5`}>
        <p className="flex items-center gap-3 text-lg font-medium">
          <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M3 12.5 9.5 19 21 5.5" pathLength={1} className="tick" />
          </svg>
          Sent. Thank you.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={action}>
          Write another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      onKeyDown={(event) => {
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          event.currentTarget.requestSubmit();
        }
      }}
      noValidate
      aria-label="Message Ranjan"
      className={`${panel} flex-col focus-within:border-ink focus-within:shadow-[0_0_0_1px_var(--ink)]`}
    >
      <textarea
        ref={messageRef}
        name="message"
        aria-label="Message"
        aria-invalid={Boolean(problem) && status === "idle" ? true : undefined}
        aria-describedby="contact-problem"
        placeholder="Write me a message"
        rows={3}
        maxLength={maxMessage}
        onChange={() => problem && setProblem("")}
        className="block max-h-80 min-h-24 w-full resize-none bg-transparent px-4 pt-4 text-lg leading-normal [field-sizing:content] placeholder:text-soft focus-visible:outline-none sm:px-5 sm:pt-5"
      />

      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex items-center justify-between gap-4 p-3 pl-4 sm:pl-5">
        <p id="contact-problem" aria-live="polite" className={`min-w-0 text-sm ${problem ? "text-accent" : "text-soft"}`}>
          {problem || "Add your email if you want a reply."}{" "}
          {status === "failed" && problem && (
            <a href={`mailto:${site.email}`} className="underline underline-offset-4">
              Email me instead
            </a>
          )}
        </p>
        <button type="submit" aria-disabled={status === "sending"} className={action}>
          {status === "sending" ? "Sending" : "Send"}
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </form>
  );
}
