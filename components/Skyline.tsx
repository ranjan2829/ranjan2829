import Image from "next/image";

/**
 * One continuous skyline of famous landmarks, made from real photos. They are in true height order,
 * with the Burj Khalifa tallest, but the height differences are reduced so Big Ben stays readable beside it.
 * All photos are public domain (CC0 or PDM):
 * rawpixel.com/image/ 6038250, 3295266, 6078409, 6079284, 6030861 and 3299845;
 * flickr.com/photos/ 186782413@N06/51404144021, 79191095@N00/55715107134 and 143278300@N03/55678483286.
 */
export function Skyline({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/skyline/landmarks.webp"
      alt=""
      width={2278}
      height={860}
      unoptimized
      className={`pointer-events-none mx-auto h-auto select-none ${className}`}
    />
  );
}
