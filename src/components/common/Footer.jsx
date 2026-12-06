import { Link } from "react-router-dom";

const links = [
  ["/understand-ei", "Understand EI"],
  ["/science-behind-ei", "The Science Behind EI"],
  ["/engineer-ei", "Engineer EI"],
  ["/people-transformation", "People Transformation"],
  ["/insights", "Insights"],
  ["/insights/videos", "Videos"],
  ["/start-a-conversation", "Start a Conversation"],
];

export default function Footer() {
  return (
    <footer className="bg-light-surface border-t border-light-outline-variant py-gutter-2xl">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <Link to="/" className="font-headline text-headline-sm text-primary hover:text-secondary">
            Enterprise Intelligence Hub
          </Link>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            EI First. AI Next. Enterprise Intelligence is the Foundation. AI is the Catalyst.
          </p>
          <p className="font-mono text-mono-sm text-light-on-surface-muted pt-gutter-sm">
            © Enterprise Intelligence Hub. All rights reserved.
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-light-on-surface-muted uppercase">Navigation</span>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-gutter-xs font-body text-body-sm text-light-on-surface-secondary">
            {links.map(([to, label]) => (
              <Link key={to} to={to} className="hover:text-secondary py-1">
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-light-on-surface-muted uppercase">Executive Enquiries</span>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            Discuss how Enterprise Intelligence applies to your organisation.
          </p>
          <Link
            to="/start-a-conversation"
            className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary py-1"
          >
            <span>Start a Conversation</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
