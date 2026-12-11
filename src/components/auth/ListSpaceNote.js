import Link from "next/link";

export default function ListSpaceNote() {
  return (
    <p className="text-body-sm text-text-muted text-center">
      Have an empty driveway or charger?{" "}
      <Link href="/sell" className="text-ink font-medium underline">List your space free</Link>
    </p>
  );
}
