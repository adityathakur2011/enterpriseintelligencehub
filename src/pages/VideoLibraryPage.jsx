import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import VideoThumbnail from "../components/videos/VideoThumbnail";
import { VIDEO_CATEGORIES } from "../data/videos";
import { getVideos } from "../services/videoService";

function watchPath(slug) {
  return `/insights/videos/watch?slug=${encodeURIComponent(slug)}`;
}

export default function VideoLibraryPage() {
  const [videos, setVideos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  function load() {
    setStatus("loading");
    getVideos()
      .then((result) => {
        setVideos(result.items);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }

  useEffect(() => {
    load();
  }, []);

  const featured = videos.find((video) => video.featured) || videos[0];
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return videos.filter((video) => {
      const matchesCategory = category === "All" || video.category === category;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = `${video.title} ${video.description} ${(video.tags || []).join(" ")} ${video.category}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [videos, category, search]);

  return (
    <main id="top" className="flex-1">
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights" className="hover:text-secondary">Insights</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Videos</span>
          </nav>
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant font-mono text-mono-xs text-light-on-surface-muted uppercase">
                VIDEO LIBRARY · EI-I02
              </span>
              <span className="font-mono text-mono-xs text-secondary uppercase">Illustrative Catalogue · Read-Only API Contract</span>
            </div>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-primary text-balance">
              Engineering &amp; Executive Video Briefings.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Concise executive briefings and technical walkthroughs exploring Enterprise Intelligence, structured context engineering, systems thinking and dependable AI adoption.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-secondary uppercase">01 · Featured Video</span>
            <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">Published Briefings</span>
          </div>
          {status === "ready" && featured ? (
            <article className="bg-dark-surface text-dark-on-surface border border-dark-outline rounded-lg p-gutter-lg md:p-gutter-2xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6">
                <Link to={watchPath(featured.slug)} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal rounded">
                  <VideoThumbnail video={featured} dark />
                </Link>
              </div>
              <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-accent-teal-dark text-on-secondary font-mono text-mono-xs uppercase">Featured Briefing</span>
                  <span className="font-mono text-mono-xs text-dark-on-surface-muted uppercase">{featured.duration} · {featured.publishedAt}</span>
                </div>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">{featured.title}</h2>
                <p className="font-body text-body-md text-dark-on-surface-muted text-pretty">{featured.description}</p>
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  {(featured.tags || []).map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-sm bg-dark-surface-elevated border border-dark-outline font-mono text-mono-xs text-dark-on-surface-muted">{tag}</span>
                  ))}
                </div>
                <div className="pt-gutter-xs">
                  <Link to={watchPath(featured.slug)} className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent-teal-dark text-on-secondary font-label text-label-lg hover:bg-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                    <span>Watch Briefing</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </section>

      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-secondary uppercase">02 · Latest Videos</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">Explore by editorial pillar or topic.</h2>
            </div>
            <div className="w-full lg:w-80">
              <label htmlFor="video-search" className="sr-only">Search videos by title, description or tags</label>
              <div className="relative">
                <span className="material-symbols-outlined text-light-on-surface-muted text-[20px] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">search</span>
                <input
                  id="video-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search title, topic or tag..."
                  className="w-full rounded border border-light-outline bg-light-surface pl-10 pr-3.5 py-2.5 font-body text-body-sm text-primary placeholder:text-light-on-surface-muted focus:border-secondary focus:ring-secondary"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm border-b border-light-outline-variant pb-gutter-md" role="group" aria-label="Filter videos by category">
            {["All", ...VIDEO_CATEGORIES].map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={active
                    ? "px-3 py-1.5 rounded-sm border border-secondary bg-accent-teal-tint text-secondary font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal"
                    : "px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface-secondary font-label text-label-md hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal"}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {status === "loading" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg" aria-live="polite" aria-busy="true">
              {[0, 1, 2].map((item) => (
                <div key={item} className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="aspect-video rounded bg-light-surface-container" />
                  <div className="h-4 w-1/3 rounded bg-light-surface-container" />
                  <div className="h-6 w-3/4 rounded bg-light-surface-container" />
                  <div className="h-12 w-full rounded bg-light-surface-container" />
                </div>
              ))}
            </div>
          ) : null}

          {status === "error" ? (
            <div className="bg-light-surface-subtle border border-light-outline rounded-md p-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md" role="alert">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-tertiary uppercase">Catalogue unavailable</span>
                <h3 className="font-headline text-headline-sm text-primary">Unable to load video metadata.</h3>
                <p className="font-body text-body-sm text-light-on-surface-secondary">The read-only video API did not respond as expected. Retry loading the catalogue or return to the Editorial Hub.</p>
              </div>
              <button type="button" onClick={load} className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">
                Retry
              </button>
            </div>
          ) : null}

          {status === "ready" && filtered.length === 0 ? (
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col items-start gap-gutter-md">
              <span className="font-mono text-mono-xs text-secondary uppercase">No matching videos</span>
              <h3 className="font-headline text-headline-sm text-primary">No videos match the current filter or search query.</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary">Clear the search term or reset the category filter to view all published briefings.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setSearch("");
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded border border-light-outline bg-light-surface text-primary font-label text-label-md hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal"
              >
                Reset filters
              </button>
            </div>
          ) : null}

          {status === "ready" && filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {filtered.map((video) => (
                <article key={video.slug} className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-md">
                    <Link to={watchPath(video.slug)} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal rounded">
                      <VideoThumbnail video={video} />
                    </Link>
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-xs text-secondary uppercase">{video.category}</span>
                      <span className="font-mono text-mono-xs text-light-on-surface-muted">{video.duration}</span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-primary">
                      <Link to={watchPath(video.slug)} className="hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">{video.title}</Link>
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">{video.description}</p>
                  </div>
                  <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted">{video.publishedAt}</span>
                    <Link to={watchPath(video.slug)} className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">
                      <span>Watch Video</span>
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">Enterprise Intelligence Hub</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-dark-on-surface text-balance">Explore the Thinking Behind Enterprise Intelligence.</h2>
            <p className="font-body text-body-lg text-dark-on-surface-muted text-pretty">Return to the Insights editorial hub or start an exploratory conversation about applying Enterprise Intelligence in your organisation.</p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link to="/insights" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-dark-outline bg-dark-surface-elevated text-dark-on-surface font-label text-label-lg hover:border-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">Editorial Hub</Link>
            <Link to="/start-a-conversation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent-teal-dark text-on-secondary font-label text-label-lg hover:bg-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <span>Start a Conversation</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
