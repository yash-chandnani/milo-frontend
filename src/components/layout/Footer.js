import Link from "next/link";
import Logo from "./Logo";

const COLUMNS = [
  { title: "Explore", links: [["/explore", "Find Parking"], ["/ev", "EV Charging"], ["/sell", "List a Space"]] },
  { title: "Platform", links: [["/#how-it-works", "How It Works"], ["/#about", "About Milo"], ["/workspace", "My Workspace"]] },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white border-t border-ink-muted mb-16 lg:mb-0">
      <div className="wrap py-14 grid grid-cols-2 md:grid-cols-12 gap-10">
        <div className="col-span-2 md:col-span-5 flex flex-col gap-4">
          <Logo className="h-10" />
          <p className="text-body-md text-text-soft max-w-sm">
            A free community parking and EV charging discovery marketplace for Ahmedabad. Drivers and owners, talking directly.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2 flex flex-col gap-3">
            <h3 className="label-mono text-lime">{col.title}</h3>
            {col.links.map(([href, label]) => (
              <Link key={href} href={href} className="text-body-md text-text-soft hover:text-white transition-colors duration-state">
                {label}
              </Link>
            ))}
          </nav>
        ))}
        <div className="col-span-2 md:col-span-3 flex flex-col gap-3">
          <h3 className="label-mono text-lime">Contact</h3>
          <a href="mailto:hello@milo.in" className="text-body-md text-text-soft hover:text-white">hello@milo.in</a>
          <p className="text-body-md text-text-soft">Bodakdev, Ahmedabad, Gujarat</p>
        </div>
      </div>
      <div className="border-t border-ink-muted">
        <div className="wrap py-5 flex flex-col sm:flex-row gap-2 justify-between">
          <p className="label-mono text-text-soft">© 2026 Milo · Ahmedabad, Gujarat</p>
          <p className="label-mono text-text-soft">Meet. Link. Go. · No commission · Free for everyone</p>
        </div>
      </div>
    </footer>
  );
}
