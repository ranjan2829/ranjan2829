import { ink, sun } from "@/lib/fuji";

/** The last thing on the page: a Japanese coast set in type, as wide as the window. */
export function Fuji() {
  return (
    <footer role="img" aria-label="Text art of Mount Fuji, a red sun behind a torii gate, and a pagoda above the sea" className="fuji overflow-hidden">
      <div aria-hidden className="fuji-art relative w-fit select-none whitespace-pre font-code">
        <pre className="font-[inherit]">{ink}</pre>
        <pre className="absolute inset-0 font-[inherit] text-alert">{sun}</pre>
      </div>
    </footer>
  );
}
