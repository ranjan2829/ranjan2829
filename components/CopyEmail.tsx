"use client";

import { useEffect, useState } from "react";
import { button } from "@/components/ui/button";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy");

  useEffect(() => {
    if (label === "Copy") return;
    const reset = setTimeout(() => setLabel("Copy"), 1800);
    return () => clearTimeout(reset);
  }, [label]);

  const copy = () =>
    navigator.clipboard.writeText(email).then(
      () => setLabel("Copied"),
      () => setLabel("Press and hold to copy")
    );

  return (
    <button type="button" onClick={copy} aria-label={`Copy ${email}`} className={button("small", "min-w-20")}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
