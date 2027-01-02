import Image, { type StaticImageData } from "next/image";

import dubai from "@/public/skylines/dubai.webp";
import london from "@/public/skylines/london.webp";
import newYork from "@/public/skylines/new-york.webp";
import sanFrancisco from "@/public/skylines/san-francisco.webp";
import tokyo from "@/public/skylines/tokyo.webp";

/**
 * Public domain (CC0) drawings from Openclipart, recoloured to match the page:
 * openclipart.org/detail/153361, 279645, 319829, 237006 and 286667.
 */
const rows: { city: string; image: StaticImageData }[][] = [
  [{ city: "London", image: london }],
  [{ city: "New York", image: newYork }, { city: "Tokyo", image: tokyo }],
  [{ city: "San Francisco", image: sanFrancisco }, { city: "Dubai", image: dubai }],
];

/** Five skylines. Cities that share a row are widened by their shape, so they stand equally tall. */
export function Skylines() {
  return (
    <div className="grid gap-12 px-5 pb-24 sm:px-8 lg:gap-16 lg:pb-32">
      {rows.map((row) => (
        <div key={row[0].city} className="flex flex-col gap-12 md:flex-row md:gap-10 lg:gap-16">
          {row.map(({ city, image }) => (
            <figure key={city} className="min-w-0" style={{ flex: `${image.width / image.height} 1 0%` }}>
              <Image src={image} alt={`${city} skyline`} sizes={row.length > 1 ? "(min-width: 48rem) 70vw, 100vw" : "100vw"} className="h-auto w-full" />
              <figcaption className="mt-3 text-center text-sm text-soft">{city}</figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}
