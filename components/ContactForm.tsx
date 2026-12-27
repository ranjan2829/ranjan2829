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

  const panel = "relative flex min-h-80 flex-col items-center justify-between bg-ink p-6 text-center text-paper sm:p-10";
  const action =
    "group inline-flex h-12 shrink-0 cursor-pointer items-center gap-3 bg-paper px-6 font-medium text-ink transition-[background-color,color,transform] duration-200 hover:bg-pencil hover:text-paper focus-visible:outline-paper active:scale-[0.98]";
  const large = "text-balance text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.25] tracking-[-0.025em]";

  if (status === "sent") {
    return (
      <div role="status" className={panel}>
        <p className={`${large} flex items-center gap-4`}>
          <svg aria-hidden viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.5">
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
      className={panel}
    >
      <textarea
        ref={messageRef}
        name="message"
        aria-label="Message"
        aria-invalid={Boolean(problem) && status === "idle" ? true : undefined}
        aria-describedby="contact-problem"
        placeholder="Write me a message. Add your email if you want a reply."
        maxLength={maxMessage}
        onChange={() => problem && setProblem("")}
        className={`${large} min-h-40 w-full resize-none bg-transparent text-center caret-paper [field-sizing:content] placeholder:text-[#a39c8f] focus-visible:outline-none`}
      />

      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col items-center gap-4">
        <p id="contact-problem" role="alert" className="min-w-0">
          {problem}{" "}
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
