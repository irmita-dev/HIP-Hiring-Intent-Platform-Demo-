import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";

export function Shell(props: { children: ReactNode }) {
  return (
    <div>
      <header className="header">
        <div className="container">
          <div className="headerInner">
            <Link to="/" className="brand" aria-label="HIP demo home">
              <span className="brandDot" aria-hidden="true" />
              <span className="brandName">HIP</span>
              <span className="brandBadge">Demo</span>
            </Link>

            <nav className="nav" aria-label="Primary">
              <NavItem to="/jobs" label="Jobs" />
              <NavItem to="/jobs/new" label="Create" />
              <NavItem to="/reset" label="Reset" />
            </nav>
          </div>
        </div>
      </header>

      <main className="page">
        <div className="container">{props.children}</div>
      </main>
    </div>
  );
}

function NavItem(props: { to: string; label: string }) {
  return (
    <NavLink to={props.to} className={({ isActive }) => (isActive ? "active" : "")} aria-label={props.label}>
      {props.label}
    </NavLink>
  );
}