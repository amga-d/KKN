import Image from "next/image";
import { cn } from "@/lib/utils";

/** A photo in a phone arrangement: full width of the column, or bleeding to the edges. */
export function PhonePhoto({
  file,
  alt,
  ratio,
  bleed = false,
  className,
  position,
  sizes = "100vw",
}: {
  file: string;
  alt: string;
  /** width / height of the frame on the phone */
  ratio: number;
  bleed?: boolean;
  className?: string;
  /** object-position, to keep the subject in frame */
  position?: string;
  sizes?: string;
}) {
  return (
    <div className={cn("pd-photo relative", bleed && "pd-bleed", className)} style={{ aspectRatio: ratio }}>
      <Image
        src={`/profildesa/${file}`}
        alt={alt}
        fill
        unoptimized
        sizes={sizes}
        style={{ objectFit: "cover", objectPosition: position }}
      />
    </div>
  );
}
