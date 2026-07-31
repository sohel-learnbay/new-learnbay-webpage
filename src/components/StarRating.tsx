import Image from "next/image";

/**
 * 5-star row, 11px slots with the leaf inset captured from Figma
 * (outer 11x11 icon box, 10.084x9.658 glyph).
 */
export default function StarRating({ half = 1 }: { half?: number }) {
  return (
    <span className="flex items-start gap-px h-[11px] w-[59px] shrink-0">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="relative block size-[11px] shrink-0 overflow-hidden">
          <span className="absolute inset-[8.35%_8.35%_12.19%_8.31%]">
            <Image
              src={
                i >= 5 - half ? "/figma/star-half.svg" : "/figma/star-full.svg"
              }
              alt=""
              width={11}
              height={10}
              className="absolute inset-[-5.24%_-5%] block size-full max-w-none"
            />
          </span>
        </span>
      ))}
    </span>
  );
}
