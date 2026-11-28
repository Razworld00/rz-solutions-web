'use client';

import { HUB_GROUPS, HUB_MODULES } from '@/lib/hub';

/** Interactive module grid: search + group filters for the Intelligence Hub catalogue. */
export default function HubModuleGrid({ q, setQ, setGroup, group }: {
  q: string;
  setQ: (v: string) => void;
  setGroup: (v: string) => void;
  group: string;
}) {
  const query = q.trim().toLowerCase();
  const filtered = HUB_MODULES.filter((m) => {
    if (group !== 'all' && m.group !== group) return false;
    if (!query) return true;
    return (
      m.name.toLowerCase().includes(query) ||
      m.short.toLowerCase().includes(query) ||
      m.desc.toLowerCase().includes(query) ||
      m.tag.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {HUB_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroup(g.id)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              group === g.id
                ? 'bg-brand/10 border-brand text-brand'
                : 'border-line text-muted hover:text-fg hover:border-line/70'
            }`}
          >
            {g.label} ({g.count})
          </button>
        ))}
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search modules…"
          className="ml-auto min-w-40 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-brand"
          aria-label="Search hub modules"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-xl border border-line/50 bg-surface/60 px-4 py-8 text-center text-sm text-muted">
            No modules match your search.
          </div>
        ) : (
          filtered.map((m) => (
            <div key={m.id} className="rounded-xl border border-line/50 bg-surface/60 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-fg">{m.name}</h3>
                <span className="rounded-full border border-line px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">{m.tag}</span>
              </div>
              <p className="text-sm text-muted mt-1">{m.short}</p>
              <p className="text-xs text-muted mt-2 leading-relaxed">{m.desc}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
