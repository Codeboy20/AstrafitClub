import { Link } from "react-router-dom";
import { navItems } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--line)] py-10">
      <div className="shell flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <p className="font-display text-2xl">AstraFit Club</p>
          <p className="mt-3 text-sm leading-7 text-muted">
            Software developed by Jaydeep Singh Rathore
          </p>
        </div>

        <div className="text-faint flex flex-wrap gap-4 text-sm">
          {navItems.map((item) => (
            <Link key={item.href} to={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
