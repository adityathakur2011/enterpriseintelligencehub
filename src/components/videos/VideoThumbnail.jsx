export function posterFor(video) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#14243A"/><rect x="48" y="48" width="1184" height="624" rx="8" fill="#202B38" stroke="#38475F" stroke-width="2"/><text x="96" y="120" fill="#16A6A1" font-family="monospace" font-size="22" letter-spacing="1">${escapeXml(video.category.toUpperCase())}</text><text x="1184" y="120" text-anchor="end" fill="#BAC8DB" font-family="monospace" font-size="22">${escapeXml(video.duration)}</text><text x="96" y="340" fill="#FFFFFF" font-family="sans-serif" font-size="44" font-weight="700">${escapeXml(video.title)}</text><text x="96" y="395" fill="#BAC8DB" font-family="monospace" font-size="20">ENTERPRISE INTELLIGENCE HUB · BRIEFING ${escapeXml(String(video.videoId).toUpperCase())}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default function VideoThumbnail({ video, dark = false }) {
  const frame = dark
    ? "bg-dark-surface-elevated border-dark-outline"
    : "bg-dark-surface border-dark-outline";

  return (
    <div className={`relative aspect-video w-full rounded border ${frame} overflow-hidden flex flex-col justify-between p-gutter-md`}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-mono-xs text-accent-teal uppercase">{video.category}</span>
        <span className="px-2 py-0.5 rounded-sm bg-dark-surface text-dark-on-surface border border-dark-outline font-mono text-mono-xs">
          {video.duration}
        </span>
      </div>
      <div className="flex items-center justify-center">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-teal-dark text-on-secondary border border-accent-teal">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">play_arrow</span>
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-dark-outline pt-2">
        <span className="font-mono text-mono-xs text-dark-on-surface-muted uppercase">{String(video.videoId).toUpperCase()}</span>
        <span className="font-mono text-mono-xs text-dark-on-surface-muted">{video.publishedAt}</span>
      </div>
    </div>
  );
}
