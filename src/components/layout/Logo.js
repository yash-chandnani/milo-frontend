import Link from "next/link";

/** Milo wordmark. onDark: lime + white tagline (header/footer); otherwise black. */
export default function Logo({ onDark = true, className = "h-9", href = "/" }) {
  const src = onDark ? "/brand/milo-logo-dark-bg.svg" : "/brand/milo-logo-light-bg.svg";
  return (
    <Link href={href} aria-label="Milo home" className="inline-flex items-center shrink-0 rounded">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Milo – Meet. Link. Go." className={`w-auto ${className}`} width="134" height="50" />
    </Link>
  );
}
