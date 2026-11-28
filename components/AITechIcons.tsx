interface TechIcon {
  label: string;
  svg: React.ReactElement;
}

const ICONS: TechIcon[] = [
  {
    label: 'Neural network',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="6" cy="8" r="2.2" />
        <circle cx="18" cy="8" r="2.2" />
        <circle cx="12" cy="4" r="2.2" />
        <circle cx="12" cy="14" r="2.2" />
        <path d="M6 8h3M18 8h-3M12 4v3.5M12 14v3.5M5.5 14 6.5 11M18.5 14 17.5 11M4 15 6 10M20 15 18 10" />
      </svg>
    ),
  },
  {
    label: 'AI assistant',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11l-4-3H6a2 2 0 0 1-2-2V7z" />
        <circle cx="15.5" cy="3.5" r="1.6" />
      </svg>
    ),
  },
  {
    label: 'Data analytics',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 20v-8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" />
        <path d="M13 20v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z" />
        <path d="M4 20v-3a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </svg>
    ),
  },
  {
    label: 'Automation',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v2.5M12 19v2.5M2.5 12h2.5M18.5 12h2.5M5.5 5.5l1.8 1.8M16.5 16.5l1.8 1.8M5.5 18.5l1.8-1.8M16.5 7.5l1.8-1.8M9 3h6M9 21h6M3 9v6M21 9v6" />
      </svg>
    ),
  },
  {
    label: 'Cloud',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 18H5a4 4 0 0 1 0-8h1.5A3 3 0 0 1 9 4a3 3 0 0 1 5.4 1.8A4 4 0 0 1 17 8a4 4 0 0 1 4 4v2a3 3 0 0 1-3 3z" />
      </svg>
    ),
  },
  {
    label: 'Code',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m16 18 6-6-6-6" />
        <path d="m8 6-6 6 6 6" />
      </svg>
    ),
  },
  {
    label: 'AI agent',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="7" width="12" height="10" rx="1.5" />
        <circle cx="9.5" cy="11" r="0.9" />
        <circle cx="14.5" cy="11" r="0.9" />
        <path d="M10.5 14h3" />
      </svg>
    ),
  },
];

export default function AITechIcons() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-5">
      {ICONS.map((icon) => (
        <div
          key={icon.label}
          className="flex flex-col items-center gap-2.5 rounded-xl border border-line/50 bg-surface/60 p-4 transition-colors hover:border-brand/40 hover:bg-surface/80"
        >
          <div className="text-brand">{icon.svg}</div>
          <span className="text-[10px] uppercase tracking-wider text-muted">{icon.label}</span>
        </div>
      ))}
    </div>
  );
}
