// shadcn/ui Button, reduced to this site's two styles.
import { cn } from "@/lib/utils";

const styles = {
  solid: "h-11 bg-ink px-5 text-paper hover:bg-accent",
  outline: "h-11 border border-ink/25 px-5 hover:border-ink hover:bg-ink hover:text-paper",
};

export const button = (style: keyof typeof styles, className?: string) =>
  cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]",
    styles[style],
    className
  );
