import Image from "next/image";

/**
 * Real photos of famous landmarks, cut out and set side by side at their real heights,
 * from the Burj Khalifa (828 m) down to Tower Bridge. All photos are public domain (CC0 or PDM):
 * rawpixel.com/image/ 6038250, 3295266, 6078409, 6079284, 6030861 and 3299845;
 * flickr.com/photos/ 186782413@N06/51404144021, 79191095@N00/55715107134 and 143278300@N03/55678483286.
 */
export function Skyline({ decorative = false, className = "" }: { decorative?: boolean; className?: string }) {
  return (
    <div className={`mx-auto max-w-[62rem] px-5 sm:px-8 ${className}`}>
      <Image
        src="/skyline/landmarks.webp"
        alt={decorative ? "" : "Golden Gate Bridge, Transamerica Pyramid, Empire State Building, Big Ben, London Eye, Tower Bridge, Burj Khalifa, Tokyo Tower and Tokyo Skytree at their real heights"}
        width={1200}
        height={430}
        unoptimized
        loading={decorative ? "eager" : "lazy"}
        className="pointer-events-none h-auto w-full select-none"
      />
    </div>
  );
}
