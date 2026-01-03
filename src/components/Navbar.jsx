import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  const linkClass = ({ isActive }) =>
    `navLink ${isActive ? "navLinkActive" : ""}`;

  return (
    <header className="topbar">
      <div className="container topbarInner">
        <div className="brandRow">
          <NavLink to="/" className="brand">
            ADA Clone
          </NavLink>

          <button
            className="burger"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((p) => !p)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <nav className={`nav ${open ? "navOpen" : ""}`}>
          <NavLink to="/programs" className={linkClass}>
            Programs
          </NavLink>
          <NavLink to="/news" className={linkClass}>
            News
          </NavLink>
          <NavLink to="/events" className={linkClass}>
            Events
          </NavLink>
          <NavLink to="/admissions" className={linkClass}>
            Admissions
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/faculties" className={linkClass}>
            Faculties
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

