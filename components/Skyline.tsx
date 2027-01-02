import Image from "next/image";

/**
 * One continuous skyline of famous landmarks, made from real photos. They are in true height order,
 * with the Burj Khalifa tallest, but the height differences are reduced so Big Ben stays readable beside it.
 * All photos are public domain (CC0 or PDM):
 * rawpixel.com/image/ 6038250, 3295266, 6078409, 6079284, 6030861 and 3299845;
 * flickr.com/photos/ 186782413@N06/51404144021, 79191095@N00/55715107134 and 143278300@N03/55678483286.
 */
export function Skyline({ decorative = false, className = "" }: { decorative?: boolean; className?: string }) {
  return (
    <div className={`mx-auto max-w-[62rem] px-5 sm:px-8 ${className}`}>
      <Image
        src="/skyline/landmarks.webp"
        alt={decorative ? "" : "One skyline of the Golden Gate Bridge, Transamerica Pyramid, Empire State Building, London Eye, Big Ben and the Houses of Parliament, Burj Khalifa, Tower Bridge, Tokyo Tower and Tokyo Skytree"}
        width={2278}
        height={860}
        unoptimized
        loading={decorative ? "eager" : "lazy"}
        className="pointer-events-none h-auto w-full select-none"
      />
    </div>
  );
}
