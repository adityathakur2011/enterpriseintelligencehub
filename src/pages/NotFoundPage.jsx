import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main id="top" className="flex-1 bg-light-surface py-section-sm lg:py-section-lg">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
        <div className="max-w-2xl flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-secondary uppercase">404</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">This page is not part of the Hub.</h1>
          <p className="font-body text-body-lg text-light-on-surface-secondary">
            The address does not match an Enterprise Intelligence Hub screen. Return home or browse the published briefings.
          </p>
          <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
            <Link to="/" className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal">
              Home
            </Link>
            <Link to="/insights/videos" className="inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg hover:bg-light-surface-subtle">
              Video Library
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
