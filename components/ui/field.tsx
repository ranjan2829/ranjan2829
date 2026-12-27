// shadcn/ui Input, Textarea and Label, on this site's theme tokens.
import * as React from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full border-0 border-b border-ink/40 bg-transparent px-0 text-lg text-ink transition-colors hover:border-ink focus-visible:border-pencil focus-visible:shadow-[0_1px_0_var(--pencil)] focus-visible:outline-none aria-invalid:border-alert";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-32 resize-y py-2.5 leading-relaxed", className)} {...props} />;
}

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn("text-[15px] text-soft", className)} {...props} />;
}
