import type { ShareLink } from "../../../types/product";

type ShareLinksProps = {
  links: ShareLink[];
};

export function ShareLinks({ links }: ShareLinksProps) {
  if (links.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-3">
      {links.map((link) => (
        <span
          key={link.platform}
          aria-label={link.label}
          className="grid h-8 w-8 place-items-center rounded-full bg-dark text-white"
          role="img"
        >
          <PlatformIcon platform={link.platform} />
        </span>
      ))}
    </div>
  );
}

function PlatformIcon({ platform }: { platform: string }) {
  if (platform === "facebook") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7C16.5 3.6 15.5 3.5 14.5 3.5c-2.5 0-4.2 1.5-4.2 4.3v2.1H7.6v3.1h2.7v8h3.2Z" />
      </svg>
    );
  }
  if (platform === "linkedin") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6.9 8.6H3.7V20h3.2V8.6ZM5.3 4a1.9 1.9 0 1 0 0 3.7 1.9 1.9 0 0 0 0-3.7ZM20.3 20h-3.2v-5.9c0-1.4-.5-2.3-1.7-2.3-1 0-1.5.6-1.8 1.3-.1.2-.1.5-.1.9V20h-3.2s.1-9.7 0-11.4h3.2v1.6c.4-.6 1.2-1.6 3-1.6 2.2 0 3.8 1.4 3.8 4.5V20Z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 5.9c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.2-.7.5-1.6.8-2.5 1a3.9 3.9 0 0 0-6.7 3.6A11.2 11.2 0 0 1 4 4.9a3.9 3.9 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.7-.5v.1c0 1.9 1.3 3.5 3.1 3.8-.6.1-1.1.2-1.7.1.5 1.6 1.9 2.7 3.6 2.7A7.9 7.9 0 0 1 2 18.4a11.1 11.1 0 0 0 6 1.8c7.2 0 11.2-6 11.2-11.2v-.5c.8-.5 1.4-1.2 1.9-2Z" />
    </svg>
  );
}
