import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { posterFor } from "../components/videos/VideoThumbnail";
import { getRelatedVideos, getVideoBySlug } from "../services/videoService";

function watchPath(slug) {
  return `/insights/videos/watch?slug=${encodeURIComponent(slug)}`;
}

export default function VideoDetailPage() {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get("slug") || "";
  const [status, setStatus] = useState("loading");
  const [video, setVideo] = useState(null);
  const [related, setRelated] = useState([]);
  const [copyStatus, setCopyStatus] = useState("");
  const [playbackNote, setPlaybackNote] = useState("");

  function load() {
    setStatus("loading");
    setPlaybackNote("");
    getVideoBySlug(slug)
      .then(async (record) => {
        if (!record) {
          setVideo(null);
          setRelated([]);
          setStatus("unavailable");
          return;
        }
        const relatedVideos = await getRelatedVideos(record.slug);
        setVideo(record);
        setRelated(relatedVideos);
        setStatus("ready");
        document.title = `${record.title} | Enterprise Intelligence Hub`;
      })
      .catch(() => setStatus("error"));
  }

  useEffect(() => {
    load();
  }, [slug]);

  const shareUrl = video
    ? `${window.location.origin}/insights/videos/watch?slug=${encodeURIComponent(video.slug)}`
    : "";

  async function shareOrCopy() {
    if (!shareUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: video.title, url: shareUrl });
        setCopyStatus("Share sheet opened.");
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus("Link copied.");
    } catch {
      setCopyStatus("Copy the link from the field above.");
    }
  }

  return (
    <main id="top" className="flex-1">
      <section className="bg-light-surface border-b border-light-outline-variant py-gutter-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights" className="hover:text-secondary">Insights</Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights/videos" className="hover:text-secondary">Videos</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">{video ? video.title : "Video Briefing"}</span>
          </nav>
        </div>
      </section>

      {status === "loading" ? (
        <section className="bg-light-surface py-section-sm lg:py-section-lg" aria-live="polite" aria-busy="true">
          <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
            <div className="aspect-video w-full rounded-lg bg-light-surface-container" />
            <div className="h-8 w-2/3 rounded bg-light-surface-container" />
            <div className="h-20 w-full rounded bg-light-surface-container" />
          </div>
        </section>
      ) : null}

      {status === "unavailable" ? (
        <section className="bg-light-surface py-section-sm lg:py-section-lg">
          <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-xl md:p-gutter-2xl max-w-2xl flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-secondary uppercase">Video unavailable</span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">The requested video could not be found.</h1>
              <p className="font-body text-body-md text-light-on-surface-secondary">This briefing may have been moved or is not currently published. Browse the Video Library to select an available briefing.</p>
              <Link to="/insights/videos" className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal w-fit">
                Back to Video Library
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {status === "error" ? (
        <section className="bg-light-surface py-section-sm lg:py-section-lg" role="alert">
          <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-gutter-xl md:p-gutter-2xl max-w-2xl flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-tertiary uppercase">API error</span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">Unable to retrieve video details.</h1>
              <p className="font-body text-body-md text-light-on-surface-secondary">The read-only metadata service did not respond. Retry loading this page or return to the Video Library.</p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button type="button" onClick={load} className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">Retry</button>
                <Link to="/insights/videos" className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded border border-light-outline bg-light-surface text-primary font-label text-label-lg hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">Video Library</Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {status === "ready" && video ? (
        <div>
          <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-gutter-2xl">
            <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
              <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
                <div className="bg-dark-surface border border-dark-outline rounded-lg overflow-hidden">
                  <video
                    key={video.slug}
                    controls
                    playsInline
                    preload="metadata"
                    poster={posterFor(video)}
                    className="w-full aspect-video bg-dark-surface block"
                    onError={() => setPlaybackNote("The playback file is not available from this address yet.")}
                  >
                    <source src={video.playbackUrl} type={video.mimeType || "video/mp4"} />
                    Your browser does not support native HTML5 video playback.
                  </video>
                  <div className="px-gutter-md py-2.5 bg-dark-surface-elevated border-t border-dark-outline flex flex-wrap items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-xs text-dark-on-surface-muted">
                      HTML5 S3/CloudFront Stream: <span className="text-accent-teal break-all">{video.playbackUrl}</span>
                      {playbackNote ? <span className="block text-dark-on-surface mt-1">{playbackNote}</span> : null}
                    </span>
                    <span className="font-mono text-mono-xs text-dark-on-surface-muted uppercase">Native Player</span>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-accent-teal-tint border border-secondary font-mono text-mono-xs text-secondary uppercase">{video.category}</span>
                    <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">Published {video.publishedAt} · Duration {video.duration}</span>
                  </div>
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">{video.title}</h1>
                  <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">{video.description}</p>
                  <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
                    {(video.tags || []).map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant font-mono text-mono-xs text-light-on-surface-secondary">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
                <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-xs text-secondary uppercase">Shareable page URL</span>
                  <div className="flex items-center gap-gutter-xs">
                    <input type="text" readOnly value={shareUrl} aria-label="Shareable page URL" className="w-full rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-mono-xs text-primary focus:border-secondary focus:ring-secondary" />
                    <button type="button" onClick={shareOrCopy} className="shrink-0 inline-flex items-center justify-center px-3 py-2 rounded border border-light-outline bg-light-surface text-primary font-label text-label-md hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">
                      {typeof navigator !== "undefined" && navigator.share ? "Share" : "Copy"}
                    </button>
                  </div>
                  <p className={`font-mono text-mono-xs text-secondary ${copyStatus ? "" : "hidden"}`} role="status" aria-live="polite">{copyStatus}</p>
                </div>

                <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-xs text-secondary uppercase">Explore related disciplines</span>
                    <h2 className="font-headline text-headline-sm text-primary">Relevant EIH Pages</h2>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    {(video.relatedPages || []).map((page) => (
                      <Link key={page.route} to={page.route} className="bg-light-surface border border-light-outline-variant rounded p-3 flex items-center justify-between gap-2 hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">
                        <span className="font-label text-label-md text-primary">{page.label}</span>
                        <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">arrow_forward</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </section>

          <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-secondary uppercase">Continue watching</span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">Related Videos</h2>
                </div>
                <Link to="/insights/videos" className="inline-flex items-center gap-1 font-label text-label-lg text-secondary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">
                  <span>All Videos</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                {related.map((item) => (
                  <article key={item.slug} className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-mono-xs text-secondary uppercase">{item.category}</span>
                        <span className="font-mono text-mono-xs text-light-on-surface-muted">{item.duration}</span>
                      </div>
                      <h3 className="font-headline text-headline-sm text-primary">
                        <Link to={watchPath(item.slug)} className="hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">{item.title}</Link>
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">{item.description}</p>
                    </div>
                    <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                      <span className="font-mono text-mono-xs text-light-on-surface-muted">{item.publishedAt}</span>
                      <Link to={watchPath(item.slug)} className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary">
                        <span>Watch</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}
