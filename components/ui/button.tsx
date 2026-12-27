// shadcn/ui Button, reduced to this site's two styles.
import { cn } from "@/lib/utils";

const styles = {
  solid: "h-11 bg-ink px-5 text-paper hover:bg-pencil",
  outline: "h-11 border border-ink/25 px-5 hover:border-ink hover:bg-ink hover:text-paper",
  small: "h-8 border border-ink/25 px-3 text-sm hover:border-ink hover:bg-ink hover:text-paper",
};

export const button = (style: keyof typeof styles, className?: string) =>
  cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]",
    styles[style],
    className
  );
