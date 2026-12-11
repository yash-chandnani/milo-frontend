import AccountView from "@/components/workspace/AccountView";

export const metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <div className="wrap py-10 pb-24 max-w-xl">
      <AccountView />
    </div>
  );
}
