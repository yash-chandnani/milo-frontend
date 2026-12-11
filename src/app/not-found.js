import EmptyState from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <div className="wrap py-16">
      <EmptyState icon="wrong_location" title="This page is not here." text="Browse the spaces listed in Ahmedabad." href="/explore" linkLabel="Find parking" />
    </div>
  );
}
