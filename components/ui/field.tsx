// shadcn/ui Input, Textarea and Label, on this site's theme tokens.
// The composer draws the frame, so the controls themselves carry no border.
import * as React from "react";
import { cn } from "@/lib/utils";

const control = "w-full bg-transparent text-ink placeholder:text-soft/70 focus-visible:outline-none";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(control, "h-7", className)} {...props} />;
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-36 resize-none leading-relaxed [field-sizing:content]", className)} {...props} />;
}

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn("block text-sm text-soft", className)} {...props} />;
}
