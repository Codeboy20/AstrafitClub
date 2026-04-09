import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navItems } from "../data/siteData";
import { MenuIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const linkBase = "nav-link text-[15px] transition";

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-5">
      <div className="nav-shell">
        <div className="nav-panel subtle-shadow flex items-center justify-between rounded-full px-5 py-4 sm:px-7">
          <Link to="/" className="flex min-w-0 items-center gap-4" onClick={closeMenu}>
            <span className="brand-mark inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-bold">
              AF
            </span>
            <div className="min-w-0">
              <p className="font-display text-base tracking-[0.42em] sm:text-lg">ASTRAFIT</p>
              <p className="text-faint truncate text-sm">Push your limits to infinity !!</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => `${linkBase} ${isActive ? "nav-link-active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <Link to={{ pathname: "/", hash: "#pricing" }} className="btn-secondary min-w-[170px] px-6 py-3 text-sm">
              Explore plans
            </Link>
            <Link to={{ pathname: "/", hash: "#contact" }} className="btn-primary min-w-[158px] px-6 py-3 text-sm">
              Book a visit
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              className="theme-icon-btn"
              aria-label="Open navigation menu"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {open ? (
          <div className="nav-panel subtle-shadow mt-3 rounded-[2rem] px-5 py-6">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={closeMenu}
                  className={({ isActive }) => `text-base ${isActive ? "nav-link-active" : "nav-link"}`}
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="soft-line my-2" />
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to={{ pathname: "/", hash: "#pricing" }} onClick={closeMenu} className="btn-secondary">
                  Explore plans
                </Link>
                <Link to={{ pathname: "/", hash: "#contact" }} onClick={closeMenu} className="btn-primary">
                  Book a visit
                </Link>
              </div>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
