import Image from "next/image";

/**
 * Famous landmarks only, side by side at their real heights, from the Burj Khalifa
 * (828 m) down to Tower Bridge. Built from public domain (CC0) drawings:
 * openclipart.org/detail/ 308970, 6944, 5326, 221971, 153361, 275637, 319829 and 313553.
 */
export function Skyline({ decorative = false, className = "" }: { decorative?: boolean; className?: string }) {
  return (
    <div className={`mx-auto max-w-[62rem] px-5 sm:px-8 ${className}`}>
      <Image
        src="/skyline/landmarks.svg"
        alt={decorative ? "" : "Golden Gate Bridge, Transamerica Pyramid, Empire State Building, Big Ben, London Eye, Tower Bridge, the Gherkin, Burj Khalifa, Tokyo Tower and Tokyo Skytree at their real heights"}
        width={1300}
        height={430}
        unoptimized
        loading={decorative ? "eager" : "lazy"}
        className="pointer-events-none h-auto w-full select-none"
      />
    </div>
  );
}
