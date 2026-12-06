import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const linkIdle =
  "py-2 font-label text-label-md text-light-on-surface-secondary hover:text-secondary transition-colors duration-state-change";
const linkActive =
  "py-2 font-label text-label-md font-semibold text-primary border-b-2 border-secondary transition-colors duration-state-change";
const mobileIdle =
  "px-3 py-2 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-subtle";
const mobileActive =
  "px-3 py-2 rounded font-label text-label-lg font-semibold bg-accent-teal-tint text-secondary";
const childIdle =
  "block px-3 py-2 rounded-sm font-body text-body-sm text-light-on-surface hover:bg-light-surface-subtle";
const childActive =
  "block px-3 py-2 rounded-sm font-body text-body-sm font-semibold text-secondary bg-accent-teal-tint";
const mobileChildIdle =
  "px-3 py-1.5 rounded font-body text-body-sm text-light-on-surface-muted hover:text-secondary";
const mobileChildActive =
  "px-3 py-1.5 rounded font-body text-body-sm font-semibold bg-accent-teal-tint text-secondary";

function desktopClass(active) {
  return active ? linkActive : linkIdle;
}

function mobileClass(active) {
  return active ? mobileActive : mobileIdle;
}

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const path = location.pathname;
  const engineerActive = path === "/engineer-ei" || path === "/structured-context-engineering";
  const insightsActive = path === "/insights" || path.startsWith("/insights/");

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
        <Link
          to="/"
          className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal"
        >
          <span className="font-headline text-headline-sm text-primary tracking-tight">Enterprise Intelligence Hub</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-lg">
          <NavLink to="/" end className={({ isActive }) => desktopClass(isActive)}>
            Home
          </NavLink>
          <NavLink to="/understand-ei" className={({ isActive }) => desktopClass(isActive)}>
            Understand EI
          </NavLink>
          <NavLink to="/science-behind-ei" className={({ isActive }) => desktopClass(isActive)}>
            The Science Behind EI
          </NavLink>

          <div className="relative group">
            <NavLink
              to="/engineer-ei"
              className={`inline-flex items-center gap-1 ${desktopClass(engineerActive)} focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal`}
            >
              <span>Engineer EI</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">expand_more</span>
            </NavLink>
            <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-full w-64 bg-light-surface border border-light-outline-variant rounded-md p-gutter-sm z-50">
              <NavLink to="/engineer-ei" end className={({ isActive }) => (isActive ? childActive : childIdle)}>
                Enterprise Intelligence Engineering
              </NavLink>
              <NavLink
                to="/structured-context-engineering"
                className={({ isActive }) => (isActive ? childActive : childIdle)}
              >
                Structured Context Engineering
              </NavLink>
            </div>
          </div>

          <NavLink to="/people-transformation" className={({ isActive }) => desktopClass(isActive)}>
            People Transformation
          </NavLink>

          <div className="relative group">
            <NavLink
              to="/insights"
              className={`inline-flex items-center gap-1 ${desktopClass(insightsActive)} focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal`}
            >
              <span>Insights</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">expand_more</span>
            </NavLink>
            <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-full w-56 bg-light-surface border border-light-outline-variant rounded-md p-gutter-sm z-50">
              <NavLink to="/insights" end className={({ isActive }) => (isActive ? childActive : childIdle)}>
                Editorial Hub
              </NavLink>
              <NavLink to="/insights/videos" className={({ isActive }) => (isActive ? childActive : childIdle)}>
                Videos
              </NavLink>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            to="/start-a-conversation"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change"
          >
            Start a Conversation
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`${menuOpen ? "block" : "hidden"} lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md`}
      >
        <div className="flex flex-col gap-gutter-xs">
          <NavLink to="/" end className={({ isActive }) => mobileClass(isActive)}>
            Home
          </NavLink>
          <NavLink to="/understand-ei" className={({ isActive }) => mobileClass(isActive)}>
            Understand EI
          </NavLink>
          <NavLink to="/science-behind-ei" className={({ isActive }) => mobileClass(isActive)}>
            The Science Behind EI
          </NavLink>
          <details key={`engineer-${path}`} className="group" open={engineerActive}>
            <summary className="flex items-center justify-between px-3 py-2 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-subtle cursor-pointer list-none">
              <span>Engineer EI</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pl-4 flex flex-col gap-1 py-1">
              <NavLink to="/engineer-ei" end className={({ isActive }) => (isActive ? mobileChildActive : mobileChildIdle)}>
                Enterprise Intelligence Engineering
              </NavLink>
              <NavLink
                to="/structured-context-engineering"
                className={({ isActive }) => (isActive ? mobileChildActive : mobileChildIdle)}
              >
                Structured Context Engineering
              </NavLink>
            </div>
          </details>
          <NavLink to="/people-transformation" className={({ isActive }) => mobileClass(isActive)}>
            People Transformation
          </NavLink>
          <details key={`insights-${path}`} className="group" open={insightsActive}>
            <summary className={`${mobileClass(insightsActive)} flex items-center justify-between cursor-pointer list-none`}>
              <span>Insights</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pl-4 flex flex-col gap-1 py-1">
              <NavLink to="/insights" end className={({ isActive }) => (isActive ? mobileChildActive : mobileChildIdle)}>
                Editorial Hub
              </NavLink>
              <NavLink to="/insights/videos" className={({ isActive }) => (isActive ? mobileChildActive : mobileChildIdle)}>
                Videos
              </NavLink>
            </div>
          </details>
          <Link
            to="/start-a-conversation"
            className="mt-gutter-sm inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-primary text-on-primary font-label text-label-lg"
          >
            Start a Conversation
          </Link>
        </div>
      </nav>
    </header>
  );
}
