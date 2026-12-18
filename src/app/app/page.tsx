'use client'

import { useEffect, useState, useRef } from 'react'

interface Deal {
  id: string; name: string; value: number; stage: string; probability: number
  closeDate: string | null
  owner: { name: string; avatar: string }
  contact: { name: string } | null
  company: { name: string } | null
}

interface TaskItem {
  id: string; title: string; dueDate: string; completed: boolean; priority: string
  deal: { name: string } | null
  user: { name: string; avatar: string }
}

interface ActivityItem {
  id: string; type: string; note: string; createdAt: string
  user: { name: string; avatar: string }
  deal: { name: string } | null
  contact: { name: string } | null
}

type View = 'pipeline' | 'contacts' | 'tasks'

const STAGES = [
  { key: 'lead', label: 'Lead', color: '#A8A29E' },
  { key: 'contacted', label: 'Contacted', color: '#3B82F6' },
  { key: 'qualified', label: 'Qualified', color: '#8B5CF6' },
  { key: 'proposal', label: 'Proposal', color: '#D97706' },
  { key: 'won', label: 'Won', color: '#22C55E' },
  { key: 'lost', label: 'Lost', color: '#EF4444' },
]

function fmt(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`
  return `$${n.toLocaleString()}`
}

function timeAgo(d: string) {
  const diff = Date.now() - new Date(d).getTime()
  const h = Math.floor(diff / 3600000)
  if (h < 1) return 'just now'
  if (h < 24) return `${h}h ago`
  const days = Math.floor(h / 24)
  return `${days}d ago`
}

export default function PipeAppPage() {
  const [view, setView] = useState<View>('pipeline')
  const [pipeline, setPipeline] = useState<Record<string, Deal[]>>({})
  const [metrics, setMetrics] = useState({ totalValue: 0, weightedForecast: 0, winRate: 0, wonValue: 0, dealCount: 0 })
  const [tasks, setTasks] = useState<TaskItem[]>([])
  const [activities, setActivities] = useState<ActivityItem[]>([])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [contacts, setContacts] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [dragging, setDragging] = useState<string | null>(null)
  const dragRef = useRef<string | null>(null)

  const load = async () => {
    const [pRes, tRes, aRes] = await Promise.all([
      fetch('/api/pipeline').then(r => r.json()),
      fetch('/api/tasks').then(r => r.json()),
      fetch('/api/activities').then(r => r.json()),
    ])
    setPipeline(pRes.pipeline || {})
    setMetrics({ totalValue: pRes.totalValue, weightedForecast: pRes.weightedForecast, winRate: pRes.winRate, wonValue: pRes.wonValue, dealCount: pRes.dealCount })
    setTasks(tRes.tasks || [])
    setActivities(aRes.activities || [])
    setLoading(false)
  }

  const loadContacts = async () => {
    const r = await fetch(`/api/contacts${search ? `?search=${encodeURIComponent(search)}` : ''}`).then(r => r.json())
    setContacts(r.contacts || [])
  }

  useEffect(() => { load() }, [])
  useEffect(() => { if (view === 'contacts') loadContacts() }, [view, search])

  const moveDeal = async (dealId: string, newStage: string) => {
    const probs: Record<string, number> = { lead: 10, contacted: 25, qualified: 50, proposal: 75, won: 100, lost: 0 }
    await fetch('/api/deals', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: dealId, stage: newStage, probability: probs[newStage] }),
    })
    load()
  }

  const toggleTask = async (id: string, completed: boolean) => {
    await fetch('/api/tasks', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, completed: !completed }),
    })
    load()
  }

  const handleDragStart = (dealId: string) => {
    setDragging(dealId)
    dragRef.current = dealId
  }

  const handleDrop = (stage: string) => {
    if (dragRef.current) {
      moveDeal(dragRef.current, stage)
      dragRef.current = null
      setDragging(null)
    }
  }

  const today = new Date().toISOString().split('T')[0]
  const actIcons: Record<string, string> = { call: '\u{1F4DE}', email: '\u{2709}\u{FE0F}', meeting: '\u{1F91D}', note: '\u{1F4DD}' }

  return (
    <div className="flex h-screen bg-pipe-bg">
      <aside className="flex w-56 flex-shrink-0 flex-col border-r border-white/10 bg-pipe-ink">
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="grid h-9 w-9 place-items-center rounded-lg text-white pipe-gradient">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <span className="text-lg font-bold font-display text-white">Pipe</span>
        </div>
        <nav className="flex-1 px-3">
          {([
            { key: 'pipeline' as View, label: 'Pipeline', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
            { key: 'contacts' as View, label: 'Contacts', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
            { key: 'tasks' as View, label: 'Tasks', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg> },
          ]).map(n => (
            <button key={n.key} onClick={() => setView(n.key)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all mb-1 ${view === n.key ? 'bg-amber-500/15 text-amber-300' : 'text-white/40 hover:bg-white/5 hover:text-white/80'}`}
            >
              {n.icon}{n.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-white/10 px-5 py-4 text-[10px] text-white/30">
          Pipe CRM &middot; Zolentix
        </div>
      </aside>

      <main className="flex-1 overflow-hidden">
        {loading ? (
          <div className="flex h-full items-center justify-center text-pipe-muted">Loading...</div>
        ) : view === 'pipeline' ? (
          <div className="flex h-full flex-col">
            <div className="border-b border-pipe-border px-6 py-4">
              <div className="mb-4 flex items-center justify-between">
                <h1 className="text-xl font-bold font-display text-pipe-ink">Sales Pipeline</h1>
                <span className="text-xs font-mono text-pipe-muted">{metrics.dealCount} deals</span>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'Pipeline Value', value: fmt(metrics.totalValue), color: '#D97706' },
                  { label: 'Weighted Forecast', value: fmt(metrics.weightedForecast), color: '#3B82F6' },
                  { label: 'Win Rate', value: `${metrics.winRate}%`, color: '#22C55E' },
                  { label: 'Won Revenue', value: fmt(metrics.wonValue), color: '#F59E0B' },
                ].map((k, i) => (
                  <div key={i} className="rounded-xl border border-pipe-border bg-white p-4">
                    <div className="text-xs font-mono text-pipe-muted">{k.label}</div>
                    <div className="mt-1 text-2xl font-bold font-display" style={{ color: k.color }}>{k.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-1 gap-3 overflow-x-auto p-4">
              {STAGES.map(s => (
                <div key={s.key} className="flex w-64 flex-shrink-0 flex-col rounded-xl border border-pipe-border bg-pipe-warm"
                  onDragOver={e => e.preventDefault()} onDrop={() => handleDrop(s.key)}>
                  <div className="flex items-center justify-between border-b border-pipe-border px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                      <span className="text-sm font-semibold text-pipe-ink">{s.label}</span>
                    </div>
                    <span className="rounded-full bg-black/[0.04] px-2 py-0.5 text-[10px] font-mono text-pipe-muted">
                      {(pipeline[s.key] || []).length}
                    </span>
                  </div>
                  <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {(pipeline[s.key] || []).map(deal => (
                      <div key={deal.id} draggable onDragStart={() => handleDragStart(deal.id)}
                        onDragEnd={() => { setDragging(null); dragRef.current = null }}
                        className={`cursor-grab rounded-lg border border-pipe-border bg-white p-3 transition-all hover:border-pipe-amber/40 hover:shadow-md active:cursor-grabbing ${dragging === deal.id ? 'opacity-40' : ''}`}>
                        <div className="mb-1 text-sm font-medium leading-tight text-pipe-ink">{deal.name}</div>
                        <div className="text-xs text-pipe-muted">{deal.company?.name}</div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-sm font-bold font-mono" style={{ color: s.color }}>{fmt(deal.value)}</span>
                          <div className="grid h-5 w-5 place-items-center rounded-full bg-pipe-amber/15 text-[8px] font-bold text-pipe-amber">{deal.owner.avatar}</div>
                        </div>
                        {deal.closeDate && <div className="mt-1.5 text-[10px] font-mono text-pipe-muted">Close: {deal.closeDate}</div>}
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-pipe-border px-4 py-2 text-[10px] font-mono text-pipe-muted text-center">
                    {fmt((pipeline[s.key] || []).reduce((sum, d) => sum + d.value, 0))}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-pipe-border px-6 py-3">
              <div className="mb-2 text-xs font-bold font-mono text-pipe-muted uppercase tracking-wider">Recent Activity</div>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {activities.slice(0, 8).map(a => (
                  <div key={a.id} className="flex-shrink-0 rounded-lg border border-pipe-border bg-white px-3 py-2 text-xs" style={{ minWidth: 200 }}>
                    <div className="flex items-center gap-2 mb-1">
                      <span>{actIcons[a.type] || ''}</span>
                      <span className="font-medium text-pipe-ink">{a.user.name}</span>
                      <span className="font-mono text-pipe-muted">{timeAgo(a.createdAt)}</span>
                    </div>
                    <div className="text-pipe-muted line-clamp-1">{a.note}</div>
                    {a.deal && <div className="mt-1 text-[10px] text-pipe-amber">{a.deal.name}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : view === 'contacts' ? (
          <div className="h-full overflow-y-auto p-6">
            <div className="mb-4 flex items-center justify-between">
              <h1 className="text-xl font-bold font-display text-pipe-ink">Contacts</h1>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search contacts..."
                className="rounded-lg border border-pipe-border bg-white px-3 py-2 text-sm text-pipe-ink outline-none placeholder:text-pipe-muted focus:border-pipe-amber/50 focus:ring-1 focus:ring-pipe-amber/20 w-64" />
            </div>
            <div className="overflow-hidden rounded-xl border border-pipe-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-pipe-border bg-pipe-warm">
                    <th className="px-4 py-3 text-left text-xs font-medium font-mono text-pipe-muted uppercase tracking-wider">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium font-mono text-pipe-muted uppercase tracking-wider">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium font-mono text-pipe-muted uppercase tracking-wider">Title</th>
                    <th className="px-4 py-3 text-left text-xs font-medium font-mono text-pipe-muted uppercase tracking-wider">Company</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map(c => (
                    <tr key={c.id} className="border-b border-pipe-border bg-white hover:bg-pipe-warm/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-pipe-ink">{c.name}</td>
                      <td className="px-4 py-3 text-pipe-muted">{c.email}</td>
                      <td className="px-4 py-3 text-pipe-muted">{c.title || '—'}</td>
                      <td className="px-4 py-3 text-pipe-amber">{c.company?.name || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 text-xs font-mono text-pipe-muted">{contacts.length} contacts</div>
          </div>
        ) : (
          <div className="h-full overflow-y-auto p-6">
            <h1 className="mb-4 text-xl font-bold font-display text-pipe-ink">Tasks & Follow-ups</h1>
            <div className="space-y-2">
              {tasks.map(t => {
                const overdue = !t.completed && t.dueDate < today
                return (
                  <div key={t.id} className={`flex items-center gap-4 rounded-xl border p-4 transition-all ${t.completed ? 'border-pipe-border bg-pipe-warm opacity-60' : overdue ? 'border-red-400/30 bg-red-50' : 'border-pipe-border bg-white'}`}>
                    <button onClick={() => toggleTask(t.id, t.completed)}
                      className={`grid h-6 w-6 flex-shrink-0 place-items-center rounded-md border-2 transition-all ${t.completed ? 'border-pipe-success bg-pipe-success/20' : 'border-pipe-muted'}`}>
                      {t.completed && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>}
                    </button>
                    <div className="flex-1">
                      <div className={`font-medium ${t.completed ? 'line-through text-pipe-muted' : 'text-pipe-ink'}`}>{t.title}</div>
                      <div className="text-xs text-pipe-muted">
                        {t.deal?.name && <span className="text-pipe-amber">{t.deal.name}</span>}
                        {t.deal?.name && ' · '}
                        {t.user.name}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium font-mono ${t.priority === 'high' ? 'bg-red-50 text-red-500' : t.priority === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-stone-100 text-pipe-muted'}`}>
                        {t.priority}
                      </span>
                      <span className={`text-xs font-mono ${overdue ? 'font-bold text-red-500' : 'text-pipe-muted'}`}>
                        {overdue ? 'Overdue' : ''} {t.dueDate}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
