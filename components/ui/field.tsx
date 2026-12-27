// shadcn/ui Input, Textarea and Label, on this site's theme tokens.
import * as React from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-lg border border-card-border bg-background px-3.5 text-base text-foreground transition-colors placeholder:text-muted hover:border-card-hover focus-visible:border-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/25 disabled:opacity-60 aria-invalid:border-accent-red aria-invalid:ring-accent-red/25";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-36 resize-y py-3 leading-relaxed", className)} {...props} />;
}

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn("text-sm font-medium text-foreground", className)} {...props} />;
}
