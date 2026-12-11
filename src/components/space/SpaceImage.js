import Image from "next/image";
import { isLocalImage, photoUrl } from "@/lib/format";

/** Listing photo with the right fallback for parking / EV. */
export default function SpaceImage({ space, src, alt, sizes = "(max-width: 768px) 100vw, 400px", priority = false, className = "" }) {
  const url = src || photoUrl(space?.photo, space?.kind);
  return (
    <Image
      src={url}
      alt={alt || `${space?.title} in ${space?.area}`}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isLocalImage(url)}
      className={`object-cover ${className}`}
    />
  );
}
