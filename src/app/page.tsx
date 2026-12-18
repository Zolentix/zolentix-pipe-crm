import Link from 'next/link'

const KANBAN = [
  { stage: 'Lead', count: 6, color: 'border-amber-500/30', deals: [
    { name: 'Sarah Chen', company: 'Acme Corp', amount: '$12,000', avatar: 'SC' },
    { name: 'James Wilson', company: 'TechFlow Inc', amount: '$8,500', avatar: 'JW' },
    { name: 'Maria Lopez', company: 'DataSphere', amount: '$24,000', avatar: 'ML' },
  ]},
  { stage: 'Qualified', count: 5, color: 'border-purple-500/30', deals: [
    { name: 'David Park', company: 'CloudNine', amount: '$18,000', avatar: 'DP' },
    { name: 'Emma Wright', company: 'BrightEdge', amount: '$32,000', avatar: 'EW' },
  ]},
  { stage: 'Proposal', count: 4, color: 'border-blue-500/30', deals: [
    { name: 'Alex Rivera', company: 'NovaTech', amount: '$45,000', avatar: 'AR' },
    { name: 'Lisa Chang', company: 'Meridian Co', amount: '$28,000', avatar: 'LC' },
  ]},
  { stage: 'Negotiation', count: 3, color: 'border-pink-500/30', deals: [
    { name: 'Omar Hassan', company: 'Atlas Digital', amount: '$67,000', avatar: 'OH' },
  ]},
  { stage: 'Won', count: 5, color: 'border-green-500/30', deals: [
    { name: 'Tom Baker', company: 'Zenith Labs', amount: '$56,000', avatar: 'TB' },
    { name: 'Nina Shah', company: 'Prism Digital', amount: '$41,000', avatar: 'NS' },
  ]},
  { stage: 'Lost', count: 2, color: 'border-red-500/30', deals: [
    { name: 'Chris Moore', company: 'Vantage AI', amount: '$22,000', avatar: 'CM', lost: true },
  ]},
]

const MARQUEE = [
  { icon: 'W', iconBg: 'bg-green-500', text: 'Zenith Labs closed for $56K', time: '2 min ago' },
  { icon: 'N', iconBg: 'bg-amber-500', text: 'New lead: Acme Corp added', time: '8 min ago' },
  { icon: 'C', iconBg: 'bg-blue-500', text: 'Call scheduled with BrightEdge', time: '15 min ago' },
  { icon: 'W', iconBg: 'bg-green-500', text: 'Prism Digital closed for $41K', time: '1h ago' },
  { icon: 'N', iconBg: 'bg-amber-500', text: 'NovaTech moved to Proposal', time: '2h ago' },
  { icon: 'C', iconBg: 'bg-blue-500', text: 'Follow-up with DataSphere', time: '3h ago' },
]

const FEATURES = [
  { title: 'Visual Pipeline', desc: 'Drag-and-drop deals between six stages. See your entire pipeline at a glance with value totals per column.', tall: true,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg> },
  { title: 'Weighted Forecast', desc: 'Each stage carries a probability. Pipeline value is weighted automatically so you know what to expect.',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> },
  { title: 'Activity Logging', desc: 'Log calls, emails, meetings, and notes against any deal or contact. Full timeline of every touchpoint.',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg> },
  { title: 'Contact Management', desc: 'Unified contact profiles with company associations, deal history, and activity timeline. Search and filter by any field.', tall: true,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg> },
  { title: 'Task Management', desc: 'Create tasks with priorities and due dates, link them to deals. Overdue items are flagged automatically.',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> },
  { title: 'Company Profiles', desc: 'Track companies with industry, size, revenue, and domain. See all contacts and deals for each company.',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg> },
]

const FEED = [
  { initials: 'TB', name: 'Tom Baker', action: 'closed deal with Zenith Labs', time: '2 minutes ago', amount: '$56K', grad: 'from-amber-500 to-amber-400' },
  { initials: 'SC', name: 'Sarah Chen', action: 'added note to Acme Corp', time: '15 minutes ago', amount: '', grad: 'from-blue-500 to-blue-400' },
  { initials: 'AR', name: 'Alex Rivera', action: 'sent proposal to NovaTech', time: '1 hour ago', amount: '$45K', grad: 'from-purple-500 to-purple-400' },
  { initials: 'NS', name: 'Nina Shah', action: 'closed deal with Prism Digital', time: '3 hours ago', amount: '$41K', grad: 'from-pink-500 to-pink-400' },
  { initials: 'EW', name: 'Emma Wright', action: 'scheduled demo with BrightEdge', time: '4 hours ago', amount: '$32K', grad: 'from-green-500 to-green-400' },
]

export default function PipeLanding() {
  return (
    <div className="min-h-screen bg-pipe-bg text-pipe-ink">
      {/* Sidebar nav (desktop) */}
      <nav className="fixed top-0 left-0 w-[72px] h-screen bg-pipe-ink z-50 hidden md:flex flex-col items-center py-6 gap-2">
        <Link href="https://zolentix.com" className="w-10 h-10 rounded-[10px] flex items-center justify-center text-white/30 hover:text-white hover:bg-white/[0.06] transition-all mb-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        </Link>
        <div className="w-10 h-10 rounded-[10px] bg-amber-600/10 flex items-center justify-center font-display font-black text-amber-500 text-[22px]">P</div>
        <div className="flex-1" />
      </nav>

      <div className="md:ml-[72px]">
        {/* Hero */}
        <section className="min-h-screen px-6 md:px-20 flex flex-col justify-center relative">
          <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-pipe-amber flex items-center gap-3 mb-10">
            <span className="w-10 h-px bg-pipe-amber" />Sales Pipeline CRM
          </div>
          <h1 className="font-display font-black text-[clamp(52px,8vw,120px)] leading-[0.92] tracking-[-0.03em] mb-12">
            Close <em className="font-normal italic text-pipe-amber">faster</em>,<br/>
            sell <span className="text-transparent" style={{ WebkitTextStroke: '2px #1C1917' }}>smarter</span>
          </h1>
          <div className="flex flex-col md:flex-row md:items-end gap-10 md:gap-20 border-t border-pipe-border pt-8">
            <p className="text-[17px] leading-relaxed text-pipe-muted max-w-[480px]">
              Visual pipeline management that keeps your team aligned and your deals moving. From first contact to closed-won, every step is tracked.
            </p>
            <Link href="/app" className="pipe-btn-primary whitespace-nowrap">
              Open Pipeline
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </Link>
          </div>

          {/* Kanban visual */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-6 gap-3">
            {KANBAN.map((col) => (
              <div key={col.stage} className={`bg-white rounded-2xl p-5 border border-pipe-border min-h-[280px]`}>
                <div className={`flex justify-between items-center mb-4 pb-3 border-b ${col.color}`}>
                  <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-pipe-muted">{col.stage}</span>
                  <span className="font-mono text-[11px] text-pipe-muted bg-black/[0.04] px-2 py-0.5 rounded-full">{col.count}</span>
                </div>
                {col.deals.map((d) => (
                  <div key={d.name} className={`p-3.5 bg-pipe-bg rounded-[10px] mb-2.5 border border-pipe-border hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/[0.06] transition-all cursor-grab ${'lost' in d && d.lost ? 'opacity-50' : ''}`}>
                    <div className="font-semibold text-[13px] mb-1">{d.name}</div>
                    <div className="text-[11px] text-pipe-muted">{d.company}</div>
                    <div className="flex justify-between items-center mt-2.5">
                      <span className="font-mono text-xs font-medium text-pipe-amber">{d.amount}</span>
                      <span className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-amber-400 flex items-center justify-center text-[9px] text-white font-semibold">{d.avatar}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Deal marquee */}
        <div className="border-t border-b border-pipe-border py-8 mt-20 overflow-hidden">
          <div className="flex gap-6 animate-deal-scroll" style={{ width: 'max-content' }}>
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3 bg-white rounded-full border border-pipe-border whitespace-nowrap">
                <span className={`w-7 h-7 rounded-full ${m.iconBg} flex items-center justify-center text-xs font-bold text-white`}>{m.icon}</span>
                <div>
                  <div className="text-[13px] font-medium">{m.text}</div>
                  <div className="font-mono text-[10px] text-pipe-muted">{m.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features masonry */}
        <section className="px-6 md:px-20 py-24 md:py-32">
          <h2 className="font-display font-black text-[clamp(36px,5vw,56px)] leading-[1.05] tracking-[-0.02em] mb-4">
            Everything your team needs<br/>to <em className="font-normal italic text-pipe-amber">close deals</em>
          </h2>
          <p className="text-base text-pipe-muted mb-16 max-w-[480px]">
            Pipe CRM gives sales teams a visual, intuitive pipeline with the tools they need to stay organized.
          </p>
          <div className="columns-1 md:columns-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className={`break-inside-avoid mb-5 bg-white rounded-2xl ${f.tall ? 'p-8 md:p-12' : 'p-8'} border border-pipe-border hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.06] transition-all`}>
                <div className="w-10 h-10 rounded-[10px] bg-amber-500/[0.08] flex items-center justify-center text-pipe-amber mb-5">{f.icon}</div>
                <h3 className={`font-display font-bold ${f.tall ? 'text-2xl' : 'text-xl'} mb-2.5`}>{f.title}</h3>
                <p className="text-sm leading-relaxed text-pipe-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Activity feed */}
        <section className="px-6 md:px-20 py-24 md:py-32 bg-pipe-warm border-t border-pipe-border">
          <h2 className="font-display font-black text-[clamp(36px,5vw,48px)] tracking-[-0.02em] mb-12">
            Live <em className="font-normal italic text-pipe-amber">activity</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex flex-col">
              {FEED.map((f) => (
                <div key={f.initials + f.time} className="grid grid-cols-[48px_1fr_auto] gap-4 py-5 border-b border-pipe-border items-center hover:bg-amber-500/[0.02] transition-colors rounded-lg -mx-4 px-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${f.grad} flex items-center justify-center font-bold text-sm text-white`}>{f.initials}</div>
                  <div>
                    <div className="text-sm"><strong className="font-semibold">{f.name}</strong> {f.action}</div>
                    <div className="font-mono text-[10px] text-pipe-muted mt-0.5">{f.time}</div>
                  </div>
                  {f.amount && <div className="font-display text-xl font-bold text-pipe-amber">{f.amount}</div>}
                </div>
              ))}
            </div>
            <div className="bg-white rounded-[20px] p-10 border border-pipe-border">
              <h3 className="font-display text-2xl font-bold mb-6">Pipeline Summary</h3>
              {[
                { label: '6 Pipeline Stages', val: 'Lead \u2192 Won', cls: '' },
                { label: 'Deal Tracking', val: 'Value + Probability', cls: '' },
                { label: 'Contact Profiles', val: 'Company linked', cls: '' },
                { label: 'Activity Types', val: 'Call / Email / Meeting / Note', cls: '' },
                { label: 'Task Priorities', val: 'Low / Medium / High', cls: '' },
                { label: 'Win Rate', val: 'Calculated live', cls: 'text-green-500' },
              ].map((r) => (
                <div key={r.label} className="flex justify-between py-4 border-b border-pipe-border">
                  <span className="text-sm text-pipe-muted">{r.label}</span>
                  <span className={`font-mono text-sm font-medium ${r.cls}`}>{r.val}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 md:px-20 py-40 md:py-52 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.06),transparent_70%)] pointer-events-none" />
          <h2 className="font-display font-black text-[clamp(48px,7vw,88px)] leading-[0.95] tracking-[-0.03em] mb-6 relative">
            Your pipeline,<br/><em className="font-normal italic text-pipe-amber">organized</em>
          </h2>
          <p className="text-[17px] text-pipe-muted max-w-[480px] mx-auto mb-12 relative">
            Pipe CRM gives you a visual overview of every deal, every contact, and every task \u2014 so nothing slips through the cracks.
          </p>
          <Link href="/app" className="pipe-btn-primary relative">
            Open Pipeline
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </Link>
        </section>
      </div>

      {/* Footer */}
      <footer className="md:ml-[72px] px-6 md:px-20 py-12 border-t border-pipe-border flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-display font-black text-base text-pipe-amber">Pipe CRM</span>
        <div className="flex gap-6">
          <Link href="/app" className="text-sm text-pipe-muted hover:text-pipe-ink transition-colors">Pipeline</Link>
          <Link href="/app" className="text-sm text-pipe-muted hover:text-pipe-ink transition-colors">Contacts</Link>
          <Link href="/app" className="text-sm text-pipe-muted hover:text-pipe-ink transition-colors">Tasks</Link>
        </div>
        <span className="font-mono text-[11px] text-pipe-muted">&copy; 2026 Pipe. Built with Next.js, TypeScript, Prisma</span>
      </footer>
    </div>
  )
}
