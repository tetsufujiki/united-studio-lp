const footerLinks = [
  {
    label: 'UTATTEMITA',
    sub: '歌ってみた',
    href: 'https://utattemita.united-studio.com',
  },
  {
    label: 'STUDIO',
    sub: '設備・スタジオ',
    href: 'https://studio.united-studio.com',
  },
  {
    label: 'RESERVE',
    sub: '空き状況・予約',
    href: 'https://reserve.united-studio.com',
  },
  {
    label: 'UNITED STUDIO',
    sub: '公式サイト',
    href: 'https://united-studio.com/',
  },
];

export function FooterSection() {
  return (
    <footer className="relative border-t border-usi-hairline-dark bg-usi-ink px-6 pb-[calc(var(--rec-dock-height)+24px+env(safe-area-inset-bottom))] pt-7 md:px-12 md:pt-9">
      <div className="relative z-10 mx-auto max-w-6xl lg:px-4">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          {/* Company name */}
          <p lang="en" className="font-sans text-[12px] font-semibold uppercase leading-none tracking-[0.3em] text-usi-cream max-[360px]:text-[11px] max-[360px]:tracking-[0.2em] sm:text-[15px]">
            UNITED STUDIO INC
          </p>

          {/* 4 navigation links */}
          <nav aria-label="サイトナビゲーション">
            <ul className="grid grid-cols-2 gap-x-7 gap-y-1 sm:grid-cols-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 flex-col justify-center gap-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-usi-cream"
                  >
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-usi-cream-muted transition-colors duration-200 group-hover:text-usi-cream">
                      {link.label}
                    </span>
                    <span className="text-xs text-usi-cream-muted transition-colors group-hover:text-usi-cream">
                      {link.sub}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
