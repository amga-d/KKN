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
}: {
  file: string;
  alt: string;
  /** width / height of the frame on the phone */
  ratio: number;
  bleed?: boolean;
  className?: string;
  /** object-position, to keep the subject in frame */
  position?: string;
}) {
  return (
    <div className={cn("relative", bleed && "pd-bleed", className)} style={{ aspectRatio: ratio }}>
      <Image
        src={`/profildesa/${file}`}
        alt={alt}
        fill
        unoptimized
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: position }}
      />
    </div>
  );
}
